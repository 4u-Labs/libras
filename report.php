<?php
declare(strict_types=1);

require_once __DIR__ . '/report-service.php';
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('Cross-Origin-Resource-Policy: same-origin');

function libras_report_respond(array $result): never
{
    http_response_code($result['status']);
    echo json_encode($result['body'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if (!in_array($method, ['GET', 'POST'], true)) {
    header('Allow: GET, POST');
    libras_report_respond(libras_report_error('method_not_allowed', 405));
}
if (!libras_report_origin_allowed($_SERVER)) {
    libras_report_respond(libras_report_error('origin_denied', 403));
}

session_name('LIBRASREPORTSID');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/app/libras/report.php'), '/') . '/',
    'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        in_array(strtolower($_SERVER['HTTP_HOST'] ?? ''), ['4u.ia.br', 'www.4u.ia.br'], true),
    'httponly' => true,
    'samesite' => 'Lax',
]);
ini_set('session.use_strict_mode', '1');
if (!session_start()) {
    libras_report_respond(libras_report_error('server_error', 503));
}
if (!isset($_SESSION['libras_report_csrf']) || !is_string($_SESSION['libras_report_csrf'])) {
    $_SESSION['libras_report_csrf'] = bin2hex(random_bytes(32));
}
$csrf = $_SESSION['libras_report_csrf'];
if ($method === 'GET') {
    session_write_close();
    libras_report_respond(['status' => 200, 'body' => ['csrf' => $csrf]]);
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16000) {
    session_write_close();
    libras_report_respond(libras_report_error('too_large', 413));
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    session_write_close();
    libras_report_respond(libras_report_error('invalid_request', 415));
}
$raw = file_get_contents('php://input', false, null, 0, 16001);
if ($raw === false || strlen($raw) > 16000) {
    session_write_close();
    libras_report_respond(libras_report_error('too_large', 413));
}
try {
    $input = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
} catch (JsonException $error) {
    $input = null;
}
if (!is_array($input)) {
    session_write_close();
    libras_report_respond(libras_report_error('invalid_request'));
}
if (!isset($input['csrf']) || !is_string($input['csrf']) || !hash_equals($csrf, $input['csrf'])) {
    session_write_close();
    libras_report_respond(libras_report_error('csrf_expired', 403));
}

try {
    $manifest = json_decode(file_get_contents(__DIR__ . '/assets/signs-2d/manifest.json'), true, 32, JSON_THROW_ON_ERROR);
    $validated = libras_report_validate($input, $manifest);
    if (isset($validated['body'])) {
        session_write_close();
        libras_report_respond($validated);
    }
    $now = time();
    if ($now - (int) ($_SESSION['libras_report_last_attempt'] ?? 0) < 60) {
        session_write_close();
        header('Retry-After: 60');
        libras_report_respond(libras_report_error('rate_limited', 429));
    }
    if (!libras_report_rate_limit($_SERVER['REMOTE_ADDR'] ?? 'unknown', sys_get_temp_dir() . '/librasfacil-report-rate-v1', $now)) {
        session_write_close();
        header('Retry-After: 60');
        libras_report_respond(libras_report_error('rate_limited', 429));
    }
    $_SESSION['libras_report_last_attempt'] = $now;
    session_write_close();
    libras_report_respond(libras_report_deliver($validated['data']));
} catch (Throwable $error) {
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_write_close();
    }
    error_log('[Libras report] request could not be processed');
    libras_report_respond(libras_report_error('server_error', 503));
}
