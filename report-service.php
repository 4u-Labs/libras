<?php
declare(strict_types=1);

/** Support reports contain only user-submitted text and a public catalog ID. */
function libras_report_error(string $code, int $status = 400): array
{
    return ['status' => $status, 'body' => ['ok' => false, 'error' => $code]];
}

function libras_report_length(string $value): int
{
    return preg_match_all('/./us', $value) ?: 0;
}

function libras_report_validate(array $input, array $manifest): array
{
    foreach (['signId', 'category', 'message', 'name', 'email', 'website', 'lang', 'kind'] as $key) {
        if (isset($input[$key]) && !is_string($input[$key])) {
            return libras_report_error('invalid_request');
        }
    }
    if (trim($input['website'] ?? '') !== '') {
        return libras_report_error('invalid_request');
    }
    $kind = $input['kind'] ?? 'sign';
    if (!in_array($kind, ['sign', 'support'], true)) return libras_report_error('invalid_request');
    $signId = trim($input['signId'] ?? '');
    if (($kind === 'support' && $signId !== '') || ($kind === 'sign' && (!isset($manifest[$signId]) || !preg_match('/^[A-Z0-9_Ç]+$/uD', $signId)))) {
        return libras_report_error('invalid_sign');
    }
    $category = $input['category'] ?? '';
    if (($kind === 'support' && $category !== 'support') || ($kind === 'sign' && !in_array($category, ['image', 'meaning', 'explanation', 'regional', 'other'], true))) {
        return libras_report_error('invalid_category');
    }
    $message = trim($input['message'] ?? '');
    if (libras_report_length($message) < 10 || libras_report_length($message) > 3000) {
        return libras_report_error('message_length');
    }
    $name = trim($input['name'] ?? '');
    if (libras_report_length($name) > 100 || preg_match('/[\r\n]/', $name)) {
        return libras_report_error('invalid_name');
    }
    $email = trim($input['email'] ?? '');
    if ($email !== '' && (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email))) {
        return libras_report_error('invalid_email');
    }
    if ($kind === 'support' && ($name === '' || $email === '')) return libras_report_error('contact_required');
    if (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $message . $name . $email)) {
        return libras_report_error('invalid_request');
    }
    return ['data' => compact('signId', 'category', 'message', 'name', 'email', 'kind') + ['lang' => ($input['lang'] ?? '') === 'en' ? 'en' : 'pt']];
}

/** The fixed destination cannot be changed by the request. No user text is used as a header. */
function libras_report_envelope(array $report, string $reference): array
{
    $categories = [
        'image' => 'Imagem / Image', 'meaning' => 'Significado / Meaning',
        'explanation' => 'Explicação / Explanation', 'regional' => 'Variação regional / Regional variation',
        'other' => 'Outro / Other', 'support' => 'Suporte geral / General support',
    ];
    $support = ($report['kind'] ?? 'sign') === 'support';
    $subject = '[Libras Facil] ' . ($support ? 'Suporte ' . $reference : 'Relato ' . $reference . ' - ' . $report['signId']);
    $body = ($support ? "Contato de suporte — Libras Fácil\n\n" : "Relato de problema — Libras Fácil\n\n")
        . "Referência: {$reference}\n" . ($support ? '' : "Sinal: {$report['signId']}\n")
        . 'Categoria: ' . $categories[$report['category']] . "\n"
        . 'Nome: ' . ($report['name'] !== '' ? $report['name'] : '(não informado)') . "\n"
        . 'E-mail de retorno: ' . ($report['email'] !== '' ? $report['email'] : '(não informado)') . "\n"
        . "Idioma: {$report['lang']}\n\nMensagem:\n{$report['message']}\n\n"
        . 'Aplicativo: https://4u.ia.br/app/libras/' . "\n";
    $headers = [
        'From' => 'Libras Facil <fbr4g4@gmail.com>',
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
        'X-Libras-Report' => $reference,
    ];
    if ($report['email'] !== '') {
        $headers['Reply-To'] = $report['email'];
    }
    return [
        'to' => 'fbr4g4@gmail.com',
        'subject' => '=?UTF-8?B?' . base64_encode($subject) . '?=',
        'body' => chunk_split(base64_encode($body), 76, "\r\n"),
        'headers' => $headers,
    ];
}

/** Records attempts under an exclusive lock: at most 3/hour and 1/minute per IP. */
function libras_report_rate_limit(string $ip, string $directory, int $now): bool
{
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('rate_storage_unavailable');
    }
    $file = $directory . '/' . hash('sha256', $ip) . '.json';
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        throw new RuntimeException('rate_storage_unavailable');
    }
    @chmod($file, 0600);
    try {
        if (!flock($handle, LOCK_EX)) {
            throw new RuntimeException('rate_storage_unavailable');
        }
        $raw = stream_get_contents($handle, 4096);
        $stored = json_decode($raw ?: '[]', true);
        $times = is_array($stored) ? array_values(array_filter($stored,
            static fn ($time): bool => is_int($time) && $time > $now - 3600 && $time <= $now)) : [];
        if (count($times) >= 3 || ($times !== [] && $now - max($times) < 60)) {
            return false;
        }
        $times[] = $now;
        rewind($handle);
        if (!ftruncate($handle, 0) || fwrite($handle, json_encode($times, JSON_THROW_ON_ERROR)) === false || !fflush($handle)) {
            throw new RuntimeException('rate_storage_unavailable');
        }
        return true;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}

/** Injectable transport lets the regression suite verify mail without delivering it. */
function libras_report_deliver(array $report, ?callable $transport = null): array
{
    $reference = strtoupper(bin2hex(random_bytes(6)));
    $mail = libras_report_envelope($report, $reference);
    $failure = null;
    $transport ??= static function (array $envelope) use (&$failure): bool {
        $smtp = libras_report_smtp_config();
        if ($smtp !== null) return libras_report_smtp($envelope, $smtp, static function (string $code) use (&$failure): void { $failure = $code; });
        return @mail($envelope['to'], $envelope['subject'], $envelope['body'], $envelope['headers'], '-ffbr4g4@gmail.com');
    };
    try {
        if (!$transport($mail)) {
            return libras_report_error($failure === 'smtp_sending_disabled' ? 'mail_disabled' : 'mail_unavailable', 424);
        }
    } catch (Throwable $error) {
        return libras_report_error($failure === 'smtp_sending_disabled' ? 'mail_disabled' : 'mail_unavailable', 424);
    }
    return ['status' => 200, 'body' => ['ok' => true, 'reference' => $reference]];
}

/** Canonical production origin plus loopback origins used for local development. */
function libras_report_origin_allowed(array $server): bool
{
    if (($server['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') {
        return false;
    }
    $origin = $server['HTTP_ORIGIN'] ?? '';
    if ($origin === '') {
        // Browsers cannot read the session CSRF token cross-origin; CLI clients
        // may omit Origin but still need that token and its session cookie.
        return true;
    }
    $host = strtolower($server['HTTP_HOST'] ?? '');
    if (in_array($host, ['4u.ia.br', 'www.4u.ia.br'], true)) {
        return hash_equals('https://' . $host, $origin);
    }
    $parsed = parse_url('http://' . $host);
    $localHost = $parsed['host'] ?? '';
    if (!in_array($localHost, ['localhost', '127.0.0.1', '[::1]'], true)) {
        return false;
    }
    $scheme = !empty($server['HTTPS']) && $server['HTTPS'] !== 'off' ? 'https' : 'http';
    return hash_equals($scheme . '://' . $host, $origin);
}

/** Reuse the portal's existing SMTP settings without loading its API or copying secrets. */
function libras_report_smtp_config(?string $envFile = null): ?array
{
    $keys = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'];
    $config = [];
    $envFile ??= dirname(__DIR__, 2) . '/.env';
    if (is_readable($envFile)) {
        foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            if (str_starts_with(trim($line), '#') || !str_contains($line, '=')) continue;
            [$key, $value] = explode('=', $line, 2);
            if (in_array(trim($key), $keys, true)) $config[trim($key)] = trim($value);
        }
    }
    foreach ($keys as $key) {
        $value = getenv($key);
        if ($value !== false && $value !== '') $config[$key] = $value;
    }
    if (empty($config['SMTP_HOST']) || empty($config['SMTP_USER']) || empty($config['SMTP_PASS']) ||
        $config['SMTP_PASS'] === 'SUA_SENHA_AQUI') return null;
    return $config + ['SMTP_PORT' => '587', 'SMTP_SECURE' => 'tls'];
}

/** Use only the trusted server configuration for the outgoing identity. */
function libras_report_sender(array $config): string
{
    foreach (['SMTP_FROM', 'SMTP_USER'] as $key) {
        $value = $config[$key] ?? '';
        if (is_string($value) && !preg_match('/[\r\n]/', $value) && filter_var($value, FILTER_VALIDATE_EMAIL)) return $value;
    }
    return 'fbr4g4@gmail.com';
}

/** Native authenticated SMTP, with TLS verification and strict reply checks. */
function libras_report_smtp(array $envelope, array $config, ?callable $diagnostic = null): bool
{
    $sender = libras_report_sender($config);
    $envelope['headers']['From'] = 'Libras Facil <' . $sender . '>';
    $host = $config['SMTP_HOST'];
    $port = filter_var($config['SMTP_PORT'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
    $secure = strtolower($config['SMTP_SECURE']);
    if (!$port || !preg_match('/^[a-z0-9.-]+$/iD', $host) || !in_array($secure, ['ssl', 'tls'], true)) return false;
    $context = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $host]]);
    $socket = @stream_socket_client(($secure === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port,
        $errno, $error, 5, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) return false;
    $deadline = microtime(true) + 12;
    $read = static function () use ($socket, $deadline): string {
        $reply = '';
        for ($i = 0; $i < 100; $i++) {
            $remaining = $deadline - microtime(true);
            if ($remaining <= 0) throw new RuntimeException('smtp_timeout');
            stream_set_timeout($socket, min(3, max(1, (int) ceil($remaining))));
            $line = fgets($socket, 515);
            if ($line === false) throw new RuntimeException('smtp_read_failed');
            $reply .= $line;
            if (strlen($line) >= 4 && $line[3] === ' ') return $reply;
        }
        throw new RuntimeException('smtp_invalid_response');
    };
    $write = static function (string $command) use ($socket, $read, $deadline): string {
        $data = $command . "\r\n";
        while ($data !== '') {
            if (microtime(true) >= $deadline) throw new RuntimeException('smtp_timeout');
            $bytes = fwrite($socket, $data);
            if (!$bytes) throw new RuntimeException('smtp_write_failed');
            $data = substr($data, $bytes);
        }
        return $read();
    };
    $expect = static function (string $reply, string $code): void {
        if (!str_starts_with($reply, $code)) {
            throw new RuntimeException(stripos($reply, 'Outbound sending is disabled') !== false ? 'smtp_sending_disabled' : 'smtp_rejected');
        }
    };
    try {
        $expect($read(), '220');
        $expect($write('EHLO 4u.ia.br'), '250');
        if ($secure === 'tls') {
            $expect($write('STARTTLS'), '220');
            if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) return false;
            $expect($write('EHLO 4u.ia.br'), '250');
        }
        $expect($write('AUTH LOGIN'), '334');
        $expect($write(base64_encode($config['SMTP_USER'])), '334');
        $expect($write(base64_encode($config['SMTP_PASS'])), '235');
        $expect($write('MAIL FROM:<' . $sender . '>'), '250');
        $recipient = $write('RCPT TO:<fbr4g4@gmail.com>');
        if (!str_starts_with($recipient, '250') && !str_starts_with($recipient, '251')) return false;
        $expect($write('DATA'), '354');
        $headers = ['To: fbr4g4@gmail.com', 'Subject: ' . $envelope['subject'], 'Date: ' . date('r'),
            'Message-ID: <libras-' . strtolower($envelope['headers']['X-Libras-Report']) . '@4u.ia.br>'];
        foreach ($envelope['headers'] as $key => $value) $headers[] = $key . ': ' . $value;
        $expect($write(implode("\r\n", $headers) . "\r\n\r\n" . rtrim($envelope['body']) . "\r\n."), '250');
        @fwrite($socket, "QUIT\r\n");
        return true;
    } catch (Throwable $error) {
        if ($diagnostic !== null) $diagnostic($error->getMessage());
        return false;
    } finally {
        fclose($socket);
    }
}
