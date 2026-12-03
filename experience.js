/* Copyright (C) 2026 Fabiano Braga // 4u-Labs. Licensed under GNU AGPL-3.0. */
(function (root) {
  'use strict';
  const TEXT = {
    pt: {
      support_privacy: 'Ao enviar, sua mensagem, nome e e-mail serão enviados para fbr4g4@gmail.com para atendimento. Não inclua dados sensíveis. Requer internet.', support_sent: 'Mensagem recebida pelo servidor de e-mail. Obrigado! Referência: ', support_title: 'Fale com o suporte', support_intro: 'Envie sua dúvida, sugestão ou problema com o aplicativo.', name_label: 'Seu nome', email_label: 'E-mail para resposta', support_message: 'Mensagem', send_message: 'Enviar mensagem',
      more_tools: 'Mais ferramentas', home_tab: 'Início', search_tab: 'Buscar', communicate_tab: 'Comunicar', library_tab: 'Biblioteca',
      avatar3d_tab: 'Avatar 3D', avatar3d_home_title: 'Personagem 3D', avatar3d_home_desc: 'Veja 16 avatares 3D sinalizarem frases em tempo real', avatar3d_title: 'Personagem 3D em Libras', avatar3d_intro: 'Fale no microfone ou digite em português para ver 16 personagens 3D sinalizarem em Libras. A tradução e o 3D rodam no navegador; o microfone usa o serviço de voz do navegador.', view_in_3d: '🧊 Ver em 3D',
      kit_tool: '🤝 Kit Boas-Vindas', arcade_tool: '⚡ Jogos', l2_tool: '🔄 Português L2',
      home_eyebrow: 'LIBRAS NO SEU DIA A DIA', home_title: 'Seu próximo sinal começa aqui.',
      home_intro: 'Aprenda com a Bia, encontre o que precisa e guarde seus sinais favoritos.',
      continue_title: 'Continuar aprendendo', find_title: 'Buscar um sinal', find_desc: 'Uma palavra, expressão ou abreviação',
      communicate_title: 'Comunicar agora', communicate_desc: 'Digite ou fale para ver os sinais',
      search_label: 'Qual sinal você procura?', search_placeholder: 'Ex.: gripe, gripada ou hj', search_button: 'Buscar',
      your_path: 'Seu caminho em Libras', open_library: 'Abrir minha biblioteca',
      library_title: 'Minha biblioteca', library_intro: 'Favoritos, coleções e progresso salvos neste dispositivo, sem precisar de conta.',
      export_progress: 'Exportar progresso', import_progress: 'Importar progresso', collection_label: 'Exibir coleção',
      new_collection: 'Nova coleção', practice_collection: 'Praticar sinais', edit_kit: 'Usar no Kit', rename_collection: 'Renomear', delete_collection: 'Excluir coleção',
      load_more: 'Carregar mais', favorite_add: '☆ Favoritar', favorite_remove: '★ Favoritado', add_collection: '＋ Coleção', report_problem: 'Reportar problema',
      kit_search: 'Buscar sinais para o Kit', save_kit: 'Salvar como coleção', phrase_label: 'Texto para comunicar', filter_category: 'Filtrar por categoria',
      organize_collection: 'Organizar coleção', choose_collection: 'Adicionar à coleção', collection_name: 'Nome da coleção',
      cancel: 'Cancelar', save: 'Salvar', confirm: 'Confirmar', close: 'Fechar',
      problem_type: 'Tipo de problema', category_image: 'Imagem do sinal', category_meaning: 'Significado', category_explanation: 'Explicação', category_regional: 'Variação regional', category_other: 'Outro',
      message_label: 'Descreva o problema', name_optional: 'Nome (opcional)', email_optional: 'E-mail para resposta (opcional)',
      report_privacy: 'Ao enviar, o relato, o sinal e os dados que você preencher serão enviados para fbr4g4@gmail.com. Não inclua dados sensíveis. Requer internet.',
      email_app: 'Preparar no meu aplicativo de e-mail', email_draft: 'Rascunho preparado. Conclua o envio no seu aplicativo de e-mail; o site ainda não enviou o relato.',
      report_disabled: 'O envio automático está indisponível no provedor de e-mail. Use “Preparar no meu aplicativo de e-mail” abaixo; seu texto foi preservado.',
      send_report: 'Enviar relato', sending: 'Enviando…', report_sent: 'Relato recebido pelo servidor de e-mail. Obrigado! Referência: ',
      report_error: 'Não foi possível enviar. Seus dados continuam no formulário. Tente novamente ou escreva para fbr4g4@gmail.com.',
      report_rate: 'Limite de envios atingido. Aguarde antes de tentar novamente.',
      report_network: 'Sem conexão com o servidor. Conecte-se à internet e tente novamente; o formulário foi preservado.',
      report_validation: 'Confira o formulário: a descrição deve ter entre 10 e 3.000 caracteres e o e-mail deve ser válido, quando preenchido.',
      report_csrf: 'A sessão expirou. Tente enviar novamente; o formulário foi preservado.',
      favorites: '★ Favoritos', new_choice: '＋ Criar nova coleção', collection_saved: 'Coleção salva.', collection_removed: 'Coleção excluída.',
      favorite_saved: 'Sinal adicionado aos favoritos.', favorite_deleted: 'Sinal removido dos favoritos.', removed_from_collection: 'Sinal removido da coleção.',
      remove_sign: 'Remover da coleção', name_required: 'Informe um nome para a coleção.', collection_limit: 'O limite é de 100 coleções. Exclua uma coleção antes de criar outra.',
      empty_favorites: 'Você ainda não tem favoritos. Toque na estrela de um sinal para guardá-lo aqui.',
      empty_collection: 'Esta coleção ainda está vazia. Use “＋ Coleção” em qualquer sinal para adicionar.',
      empty_search: 'Nenhum sinal encontrado. Tente outra palavra ou expressão.', search_hint: 'Busque também por sinônimos e abreviações, como “gripada” e “hj”.',
      view_all: 'Ver todos os resultados', start_here: 'Comece pelo alfabeto e pelos sinais do dia a dia', resume: 'Retomar: ',
      stored: 'Progresso e biblioteca ficam neste navegador. Exporte uma cópia para levá-los a outro dispositivo.',
      export_ok: 'Arquivo de progresso preparado para download.', import_invalid: 'Arquivo inválido. Selecione uma exportação JSON do Libras Fácil (até 2 MB).',
      import_title: 'Importar progresso?', import_warning: 'Esta ação substitui o progresso, os favoritos e as coleções deste dispositivo. Exporte uma cópia primeiro se quiser preservá-los.',
      import_ok: 'Progresso importado.', storage_error: 'Não foi possível salvar neste navegador. Verifique o armazenamento e exporte uma cópia do seu progresso.',
      delete_title: 'Excluir esta coleção?', delete_warning: 'Os sinais do catálogo e seus favoritos serão mantidos. Esta exclusão remove somente a coleção ',
    },
    en: {
      support_privacy: 'Submitting sends your message, name and email to fbr4g4@gmail.com for support. Do not include sensitive data. Internet required.', support_sent: 'Message accepted by the mail server. Thank you! Reference: ', support_title: 'Contact support', support_intro: 'Send your question, suggestion or app issue.', name_label: 'Your name', email_label: 'Reply email', support_message: 'Message', send_message: 'Send message',
      more_tools: 'More tools', home_tab: 'Home', search_tab: 'Search', communicate_tab: 'Communicate', library_tab: 'Library',
      avatar3d_tab: 'Avatar 3D', avatar3d_home_title: '3D Character', avatar3d_home_desc: 'Watch 16 3D avatars sign sentences in real time', avatar3d_title: '3D Sign Language Character', avatar3d_intro: 'Speak into your microphone or type in Portuguese to watch 16 3D characters sign in Libras. Translation and 3D run in your browser; microphone audio uses your browser speech service.', view_in_3d: '🧊 View in 3D',
      kit_tool: '🤝 Welcome Kit', arcade_tool: '⚡ Games', l2_tool: '🔄 Portuguese L2',
      home_eyebrow: 'LIBRAS IN YOUR DAILY LIFE', home_title: 'Your next sign starts here.',
      home_intro: 'Learn with Bia, find what you need and keep your favorite signs.',
      continue_title: 'Continue learning', find_title: 'Find a sign', find_desc: 'A word, expression or abbreviation',
      communicate_title: 'Communicate now', communicate_desc: 'Type or speak to see the signs',
      search_label: 'Which sign are you looking for?', search_placeholder: 'E.g. flu, dizzy or hj (today)', search_button: 'Search',
      your_path: 'Your path in Libras', open_library: 'Open my library',
      library_title: 'My library', library_intro: 'Favorites, collections and progress saved on this device, without an account.',
      export_progress: 'Export progress', import_progress: 'Import progress', collection_label: 'Show collection',
      new_collection: 'New collection', practice_collection: 'Practice signs', edit_kit: 'Use in Kit', rename_collection: 'Rename', delete_collection: 'Delete collection',
      load_more: 'Load more', favorite_add: '☆ Favorite', favorite_remove: '★ Favorited', add_collection: '＋ Collection', report_problem: 'Report a problem',
      kit_search: 'Find signs for the Kit', save_kit: 'Save as collection', phrase_label: 'Text to communicate', filter_category: 'Filter by category',
      organize_collection: 'Organize collection', choose_collection: 'Add to collection', collection_name: 'Collection name',
      cancel: 'Cancel', save: 'Save', confirm: 'Confirm', close: 'Close',
      problem_type: 'Problem type', category_image: 'Sign image', category_meaning: 'Meaning', category_explanation: 'Explanation', category_regional: 'Regional variation', category_other: 'Other',
      message_label: 'Describe the problem', name_optional: 'Name (optional)', email_optional: 'Reply email (optional)',
      report_privacy: 'Submitting sends the report, sign and information you enter to fbr4g4@gmail.com. Do not include sensitive data. Internet required.',
      email_app: 'Prepare in my email app', email_draft: 'Draft prepared. Complete sending in your email app; the website has not sent this report.',
      report_disabled: 'Automatic sending is unavailable at the email provider. Use “Prepare in my email app” below; your text has been preserved.',
      send_report: 'Send report', sending: 'Sending…', report_sent: 'Report accepted by the mail server. Thank you! Reference: ',
      report_error: 'Could not send. Your form has been preserved. Try again or write to fbr4g4@gmail.com.',
      report_rate: 'Sending limit reached. Please wait before trying again.',
      report_network: 'Cannot reach the server. Connect to the internet and try again; your form has been preserved.',
      report_validation: 'Check the form: the description must contain 10–3,000 characters and the optional email must be valid.',
      report_csrf: 'The session expired. Try submitting again; your form has been preserved.',
      favorites: '★ Favorites', new_choice: '＋ Create a new collection', collection_saved: 'Collection saved.', collection_removed: 'Collection deleted.',
      favorite_saved: 'Sign added to favorites.', favorite_deleted: 'Sign removed from favorites.', removed_from_collection: 'Sign removed from collection.',
      remove_sign: 'Remove from collection', name_required: 'Enter a collection name.', collection_limit: 'The limit is 100 collections. Delete one before creating another.',
      empty_favorites: 'No favorites yet. Tap the star on a sign to save it here.',
      empty_collection: 'This collection is empty. Use “＋ Collection” on any sign to add it.',
      empty_search: 'No signs found. Try another word or expression.', search_hint: 'Search also recognizes synonyms and Brazilian mobile abbreviations such as “hj”.',
      view_all: 'View all results', start_here: 'Start with the alphabet and everyday signs', resume: 'Resume: ',
      stored: 'Progress and library stay in this browser. Export a copy to take them to another device.',
      export_ok: 'Progress file prepared for download.', import_invalid: 'Invalid file. Choose a Libras Fácil JSON export (up to 2 MB).',
      import_title: 'Import progress?', import_warning: 'This replaces progress, favorites and collections on this device. Export a copy first if you want to keep them.',
      import_ok: 'Progress imported.', storage_error: 'Could not save in this browser. Check storage and export a copy of your progress.',
      delete_title: 'Delete this collection?', delete_warning: 'Catalog signs and your favorites will be kept. This only deletes the collection ',
    }
  };
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function reportMailto(report) {
    const subject = report.kind === 'support' ? '[Libras Fácil] Suporte geral' : `[Libras Fácil] Relato sobre ${report.signId}`;
    const body = (report.kind === 'support' ? '' : `Sinal: ${report.signLabel} (${report.signId})\n`) + `Categoria: ${report.category}\nNome: ${report.name || '-'}\nE-mail para resposta: ${report.email || '-'}\n\n${report.message}\n\nhttps://4u.ia.br/app/libras/`;
    return 'mailto:fbr4g4@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function init(api) {
    const $ = (id) => document.getElementById(id);
    const t = (key) => (TEXT[api.getLang()] || TEXT.pt)[key] || key;
    const label = (sign) => api.getLang() === 'en' ? sign.labelEn : sign.label;
    const progress = api.getProgress;
    const SIGN_PAGE = 72;
    let visibleLibrary = SIGN_PAGE;
    let collectionDraft = null;
    let confirmAction = null;
    let reportSign = null;
    let reportMode = 'sign';
    let csrf = null;
    let noticeTimer = null;
    let reporting = false;
    let avatar3dMounted = false;
    let avatar3dReady = false;
    let pending3dText = null;

    function postTo3d(payload) {
      try {
        const frame = $('avatar3d-frame');
        if (frame?.contentWindow) frame.contentWindow.postMessage(payload, root.location.origin);
      } catch (_) {}
    }

    function mountAvatar3d(signText) {
      if (typeof signText === 'string' && signText.trim()) pending3dText = signText.trim();
      const frame = $('avatar3d-frame');
      if (!frame) return;
      if (!avatar3dMounted) {
        const base = frame.dataset.src || '3d/index.html?embed=libras';
        frame.src = `${base}&lang=${encodeURIComponent(api.getLang())}`;
        avatar3dMounted = true;
      } else if (avatar3dReady && pending3dText) {
        postTo3d({ type: 'libras3d:sign', text: pending3dText });
        pending3dText = null;
      }
    }

    function notify(message) {
      $('app-status').textContent = message;
      $('app-status').hidden = false;
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => { $('app-status').hidden = true; }, 6500);
    }
    function persist() {
      const ok = api.saveProgress();
      if (!ok) notify(t('storage_error'));
      updateHome(); syncSign();
      return ok;
    }
    function status(id, message, tone = '') {
      $(id).textContent = message;
      $(id).dataset.tone = tone;
    }
    function showDialog(id) {
      const dialog = $(id);
      if (!dialog.open) dialog.showModal();
    }
    function confirm(title, description, action) {
      $('confirm-title').textContent = title;
      $('confirm-description').textContent = description;
      confirmAction = action;
      showDialog('dialog-confirm');
      $('dialog-confirm').querySelector('[data-close-dialog]').focus();
    }
    function card(sign, allowRemove = false) {
      const favorite = progress().favorites.includes(sign.id);
      const id = escapeHtml(sign.id), name = escapeHtml(label(sign));
      return `<article class="sign-card"><button type="button" class="sign-open" data-id="${id}" aria-label="${name}"><img class="${api.mirrorCls()}" src="${api.getSignThumb(sign.id)}" alt="" loading="lazy" width="160" height="160" /><strong>${name}</strong></button><div class="sign-card-actions"><button type="button" data-favorite="${id}" aria-pressed="${favorite}" aria-label="${escapeHtml(t(favorite ? 'favorite_remove' : 'favorite_add'))}: ${name}" title="${escapeHtml(t('favorite_add'))}">${favorite ? '★' : '☆'}</button><button type="button" data-collection="${id}" aria-label="${escapeHtml(t('add_collection'))}: ${name}" title="${escapeHtml(t('add_collection'))}">＋</button><button type="button" data-report="${id}" aria-label="${escapeHtml(t('report_problem'))}: ${name}" title="${escapeHtml(t('report_problem'))}">⚑</button>${allowRemove ? `<button type="button" data-remove-sign="${id}" aria-label="${escapeHtml(t('remove_sign'))}: ${name}">−</button>` : ''}</div></article>`;
    }
    function syncSign() {
      const sign = api.getCurrentSign();
      if (!sign) return;
      const favorite = progress().favorites.includes(sign.id);
      $('btn-favorite-sign').textContent = t(favorite ? 'favorite_remove' : 'favorite_add');
      $('btn-favorite-sign').setAttribute('aria-pressed', String(favorite));
      updateHome();
    }
    function updateHome() {
      const p = progress(), sign = api.C.SIGN_MAP[p.lastSignId];
      $('continue-description').textContent = sign ? t('resume') + label(sign) : t('start_here');
      $('home-progress-summary').textContent = api.getLang() === 'en'
        ? `${p.done.length} signs practiced · ${p.favorites.length} favorites · ${p.collections.length} collections · ${p.xp} XP`
        : `${p.done.length} sinais praticados · ${p.favorites.length} favoritos · ${p.collections.length} coleções · ${p.xp} XP`;
    }
    function renderHomeSearch() {
      const query = $('home-search').value.trim();
      if (!query) {
        $('home-results').replaceChildren();
        $('home-search-status').textContent = t('search_hint');
        return;
      }
      const signs = api.searchCatalog(query);
      $('home-search-status').textContent = signs.length
        ? (api.getLang() === 'en' ? `${signs.length} results · up to 6 shown` : `${signs.length} resultados · até 6 exibidos`) : t('empty_search');
      $('home-results').innerHTML = signs.slice(0, 6).map((sign) => card(sign)).join('');
      if (signs.length > 6) {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'mini-btn';
        button.textContent = t('view_all');
        button.addEventListener('click', () => {
          $('dict-search').value = query; $('dict-search').dispatchEvent(new Event('input', {bubbles: true}));
          api.switchTab('dict'); $('dict-search').focus();
        });
        $('home-results').append(button);
      }
    }
    function selectedCollection() {
      return progress().collections.find((collection) => collection.id === $('library-filter').value);
    }
    function libraryIds() {
      return selectedCollection()?.signIds || progress().favorites;
    }
    function renderLibrary(reset = false) {
      if (reset) visibleLibrary = SIGN_PAGE;
      const previous = $('library-filter').value;
      $('library-filter').innerHTML = `<option value="favorites">${escapeHtml(t('favorites'))}</option>` + progress().collections.map((collection) => `<option value="${escapeHtml(collection.id)}">${escapeHtml(collection.name)}</option>`).join('');
      $('library-filter').value = progress().collections.some((collection) => collection.id === previous) ? previous : 'favorites';
      const collection = selectedCollection(), ids = libraryIds();
      $('btn-rename-collection').hidden = !collection;
      $('btn-delete-collection').hidden = !collection;
      $('btn-practice-collection').disabled = !ids.length;
      $('btn-edit-kit').disabled = !ids.length;
      $('library-signs').innerHTML = ids.length ? ids.slice(0, visibleLibrary).map((id) => card(api.C.SIGN_MAP[id], !!collection)).join('')
        : `<p class="empty-state">${escapeHtml(t(collection ? 'empty_collection' : 'empty_favorites'))}</p>`;
      $('library-status').textContent = api.getLang() === 'en' ? `${ids.length} signs · ${t('stored')}` : `${ids.length} sinais · ${t('stored')}`;
      $('btn-library-more').hidden = visibleLibrary >= ids.length;
    }
    function updateStars(id) {
      const favorite = progress().favorites.includes(id);
      document.querySelectorAll('[data-favorite]').forEach((button) => {
        if (button.dataset.favorite !== id) return;
        button.textContent = favorite ? '★' : '☆';
        button.setAttribute('aria-pressed', String(favorite));
        button.setAttribute('aria-label', `${t(favorite ? 'favorite_remove' : 'favorite_add')}: ${label(api.C.SIGN_MAP[id])}`);
      });
    }
    function toggleFavorite(id) {
      if (!Object.hasOwn(api.C.SIGN_MAP, id)) return;
      const ids = progress().favorites;
      const index = ids.indexOf(id);
      if (index >= 0) ids.splice(index, 1); else ids.push(id);
      const saved = persist(); updateStars(id);
      if (!$('panel-library').hidden) renderLibrary();
      if (saved) notify(t(index >= 0 ? 'favorite_deleted' : 'favorite_saved'));
    }
    function openCollection(ids = [], mode = 'add') {
      collectionDraft = {ids: ids.filter((id) => Object.hasOwn(api.C.SIGN_MAP, id)), mode};
      const current = selectedCollection();
      $('collection-dialog-title').textContent = t(mode === 'rename' ? 'rename_collection' : mode === 'new' ? 'new_collection' : 'organize_collection');
      $('collection-choice-field').hidden = mode !== 'add';
      $('collection-choice').innerHTML = `<option value="new">${escapeHtml(t('new_choice'))}</option>` + progress().collections.map((collection) => `<option value="${escapeHtml(collection.id)}">${escapeHtml(collection.name)}</option>`).join('');
      $('collection-name').value = mode === 'rename' ? current?.name || '' : '';
      $('collection-name-field').hidden = false;
      $('collection-name').required = true;
      $('collection-sign-summary').textContent = ids.length ? ids.map((id) => api.C.SIGN_MAP[id]).filter(Boolean).slice(0, 8).map(label).join(' · ') + (ids.length > 8 ? '…' : '') : '';
      status('collection-form-status', ''); showDialog('dialog-collection');
      if (mode !== 'add') $('collection-name').focus();
    }
    function saveCollection(event) {
      event.preventDefault();
      if (!collectionDraft) return;
      const {ids, mode} = collectionDraft;
      if ((mode !== 'add' || $('collection-choice').value === 'new') && !$('collection-name').value.trim()) {
        status('collection-form-status', t('name_required'), 'error'); return;
      }
      let collection = mode === 'rename' ? selectedCollection() : mode === 'add'
        ? progress().collections.find((entry) => entry.id === $('collection-choice').value) : null;
      if (!collection) {
        const name = $('collection-name').value.trim();
        if (!name) { status('collection-form-status', t('name_required'), 'error'); return; }
        if (progress().collections.length >= root.LibrasLibrary.LIMITS.maxCollections) { status('collection-form-status', t('collection_limit'), 'error'); return; }
        collection = {id: 'c-' + (root.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`), name, signIds: []};
        progress().collections.push(collection);
      }
      if (mode === 'rename') collection.name = $('collection-name').value.trim();
      collection.signIds = [...new Set([...collection.signIds, ...ids])];
      const saved = persist();
      renderLibrary(); $('library-filter').value = collection.id; renderLibrary();
      if (saved) { $('dialog-collection').close(); notify(t('collection_saved')); }
      else status('collection-form-status', t('storage_error'), 'error');
    }
    function refresh() {
      document.querySelectorAll('[data-x-i18n]').forEach((element) => { element.textContent = t(element.dataset.xI18n); });
      document.querySelectorAll('[data-x-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.xPlaceholder); });
      document.querySelectorAll('[data-x-aria]').forEach((element) => { element.setAttribute('aria-label', t(element.dataset.xAria)); });
      syncSign(); renderHomeSearch(); renderLibrary();
      if (avatar3dReady) postTo3d({ type: 'libras3d:lang', lang: api.getLang() });
      if ($('dialog-report').open) configureContact(reportMode === 'support');
      status('library-feedback', '');
    }
    async function fetchCsrf(signal) {
      const response = await fetch('./report.php', {credentials: 'same-origin', cache: 'no-store', signal, headers: {Accept: 'application/json'}});
      if (!response.ok) throw new Error('csrf');
      const data = await response.json();
      if (typeof data.csrf !== 'string') throw new Error('csrf');
      csrf = data.csrf;
    }
    function openReport(id) {
      if (reporting || !Object.hasOwn(api.C.SIGN_MAP, id)) return;
      if (reportMode !== 'sign' || reportSign !== id || $('report-status').dataset.tone === 'success') { $('report-form').reset(); status('report-status', ''); }
      reportSign = id; reportMode = 'sign'; configureContact(false);
      $('report-sign-summary').textContent = `${label(api.C.SIGN_MAP[id])} · ${id}`;
      $('btn-submit-report').disabled = false;
      showDialog('dialog-report');
      // A fresh no-store token is fetched only when needed, never cached offline.
      csrf = null;
    }
    function configureContact(support) {
      $('report-title').textContent = t(support ? 'support_title' : 'report_problem');
      $('report-privacy').textContent = t(support ? 'support_privacy' : 'report_privacy');
      $('report-category').closest('.form-field').hidden = support;
      $('report-category').required = !support;
      $('report-name').required = support; $('report-email').required = support;
      document.querySelector('label[for="report-name"]').textContent = t(support ? 'name_label' : 'name_optional');
      document.querySelector('label[for="report-email"]').textContent = t(support ? 'email_label' : 'email_optional');
      document.querySelector('label[for="report-message"]').textContent = t(support ? 'support_message' : 'message_label');
      $('btn-submit-report').textContent = t(support ? 'send_message' : 'send_report');
    }
    function openSupport() {
      if (reporting) return;
      if (reportMode !== 'support' || $('report-status').dataset.tone === 'success') {
        $('report-form').reset(); status('report-status', '');
      }
      reportMode = 'support'; reportSign = null; csrf = null;
      configureContact(true); $('report-sign-summary').textContent = t('support_intro');
      showDialog('dialog-report'); $('report-name').focus();
    }
    $('footer-support').addEventListener('click', (event) => { event.preventDefault(); openSupport(); });
    async function submitReport(event) {
      event.preventDefault();
      if (reporting || (reportMode === 'sign' && !reportSign)) return;
      const message = $('report-message').value.trim();
      if (Array.from(message).length < 10 || !$('report-form').reportValidity()) {
        status('report-status', t('report_validation'), 'error'); return;
      }
      reporting = true;
      $('btn-submit-report').disabled = true;
      $('btn-submit-report').textContent = t('sending');
      status('report-status', '');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        if (!csrf) await fetchCsrf(controller.signal);
        const response = await fetch('./report.php', {
          method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: controller.signal,
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({kind: reportMode, signId: reportSign || '', category: reportMode === 'support' ? 'support' : $('report-category').value, message,
            name: $('report-name').value.trim(), email: $('report-email').value.trim(), website: $('report-website').value,
            lang: api.getLang(), csrf})
        });
        let data;
        try { data = await response.json(); } catch (_) { data = {ok: false, error: 'server_error'}; }
        if (!response.ok || !data.ok) {
          if (data.error === 'csrf_expired') csrf = null;
          status('report-status', t(data.error === 'mail_disabled' ? 'report_disabled' : data.error === 'rate_limited' ? 'report_rate' : data.error === 'csrf_expired' ? 'report_csrf'
            : response.status === 400 ? 'report_validation' : 'report_error'), 'error');
        } else {
          $('report-form').reset();
          status('report-status', t(reportMode === 'support' ? 'support_sent' : 'report_sent') + data.reference, 'success');
        }
      } catch (_) { status('report-status', t('report_network'), 'error'); }
      finally {
        clearTimeout(timeout); reporting = false;
        $('btn-submit-report').disabled = false;
        $('btn-submit-report').textContent = t(reportMode === 'support' ? 'send_message' : 'send_report');
      }
    }
    // Delegation keeps every card action available after search/pagination.
    document.addEventListener('click', (event) => {
      const button = event.target.closest('button'); if (!button) return;
      if (button.dataset.favorite) toggleFavorite(button.dataset.favorite);
      else if (button.dataset.collection) openCollection([button.dataset.collection]);
      else if (button.dataset.report) openReport(button.dataset.report);
      else if (button.dataset.removeSign) {
        const collection = selectedCollection(); if (!collection) return;
        collection.signIds = collection.signIds.filter((id) => id !== button.dataset.removeSign);
        const saved = persist(); renderLibrary(); if (saved) notify(t('removed_from_collection'));
      } else if (button.matches('.sign-open') && !button.closest('#dict-grid')) {
        const sign = api.C.SIGN_MAP[button.dataset.id]; if (sign) api.openSign(sign);
      } else if (button.dataset.openTab) {
        api.switchTab(button.dataset.openTab);
        const panel = $('panel-' + button.dataset.openTab); panel.tabIndex = -1; panel.focus({preventScroll: true});
      }
    });
    $('btn-favorite-sign').addEventListener('click', () => toggleFavorite(api.getCurrentSign().id));
    $('btn-collection-sign').addEventListener('click', () => openCollection([api.getCurrentSign().id]));
    $('btn-sign-3d')?.addEventListener('click', () => {
      const sign = api.getCurrentSign();
      if (!sign) return;
      api.switchTab('avatar3d');
      mountAvatar3d(sign.label);
    });
    $('btn-report-sign').addEventListener('click', () => openReport(api.getCurrentSign().id));
    root.addEventListener('message', (event) => {
      const frame = $('avatar3d-frame');
      if (!frame || event.origin !== root.location.origin || event.source !== frame.contentWindow) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'libras3d:ready') {
        avatar3dReady = true;
        postTo3d({ type: 'libras3d:lang', lang: api.getLang() });
        if (pending3dText) {
          postTo3d({ type: 'libras3d:sign', text: pending3dText });
          pending3dText = null;
        }
      } else if (data.type === 'libras3d:resize') {
        const h = Math.max(680, Math.ceil(Number(data.height) || 720));
        frame.style.height = `${h}px`;
      }
    });
    $('btn-more-tools').addEventListener('click', () => {
      const open = $('tools-menu').hidden; $('tools-menu').hidden = !open;
      $('btn-more-tools').setAttribute('aria-expanded', String(open));
    });
    $('btn-continue').addEventListener('click', () => api.openSign(api.C.SIGN_MAP[progress().lastSignId] || api.C.SIGN_MAP.OI || api.C.SIGNS[0]));
    $('btn-home-search').addEventListener('click', () => { $('home-search').scrollIntoView({block: 'center'}); $('home-search').focus({preventScroll: true}); });
    $('home-search').addEventListener('input', renderHomeSearch);
    $('home-search-form').addEventListener('submit', (event) => { event.preventDefault(); renderHomeSearch(); $('home-results').querySelector('button')?.focus(); });
    $('library-filter').addEventListener('change', () => renderLibrary(true));
    $('btn-library-more').addEventListener('click', () => { visibleLibrary += SIGN_PAGE; renderLibrary(); });
    $('btn-new-collection').addEventListener('click', () => openCollection([], 'new'));
    $('btn-rename-collection').addEventListener('click', () => openCollection([], 'rename'));
    $('btn-delete-collection').addEventListener('click', () => {
      const collection = selectedCollection(); if (!collection) return;
      confirm(t('delete_title'), t('delete_warning') + '“' + collection.name + '”.', () => {
        progress().collections = progress().collections.filter((entry) => entry.id !== collection.id);
        const saved = persist(); renderLibrary(); if (saved) notify(t('collection_removed'));
      });
    });
    $('btn-practice-collection').addEventListener('click', () => {
      if (libraryIds().length) api.practice(selectedCollection()?.name || t('favorites'), [...libraryIds()]);
    });
    $('btn-edit-kit').addEventListener('click', () => api.editKit(libraryIds(), selectedCollection()?.name || t('favorites')));
    $('btn-save-kit').addEventListener('click', () => {
      const kit = api.getKit(); openCollection(kit.ids, 'new'); $('collection-name').value = kit.title;
    });
    $('collection-choice').addEventListener('change', () => {
      const creating = $('collection-choice').value === 'new';
      $('collection-name-field').hidden = !creating; $('collection-name').required = creating;
    });
    $('collection-form').addEventListener('submit', saveCollection);
    document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
    document.querySelectorAll('dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      });
    });
    $('btn-confirm-action').addEventListener('click', () => {
      const action = confirmAction; confirmAction = null; $('dialog-confirm').close(); action?.();
    });
    $('dialog-confirm').addEventListener('close', () => { confirmAction = null; });
    $('report-form').addEventListener('submit', submitReport);
    $('btn-report-email-app').addEventListener('click', () => {
      if ((reportMode === 'sign' && !reportSign) || !$('report-form').reportValidity()) return;
      if (Array.from($('report-message').value.trim()).length < 10) { status('report-status', t('report_validation'), 'error'); return; }
      const link = document.createElement('a');
      link.href = reportMailto({kind: reportMode, signId: reportSign || '', signLabel: reportSign ? label(api.C.SIGN_MAP[reportSign]) : '',
        category: reportMode === 'support' ? t('support_title') : $('report-category').selectedOptions[0].textContent, message: $('report-message').value.trim(),
        name: $('report-name').value.trim(), email: $('report-email').value.trim()});
      document.body.append(link); link.click(); link.remove();
      status('report-status', t('email_draft'));
    });

    $('btn-export-progress').addEventListener('click', () => {
      const backup = root.LibrasLibrary.createBackup(progress(), api.C.SIGN_MAP);
      const blob = new Blob([JSON.stringify(backup, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob), link = document.createElement('a');
      link.href = url; link.download = `libras-facil-progresso-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); notify(t('export_ok'));
    });
    document.querySelector('label[for="import-progress"]').addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); $('import-progress').click(); }
    });
    $('import-progress').addEventListener('change', async (event) => {
      const file = event.target.files[0]; event.target.value = ''; if (!file) return;
      try {
        if (file.size > root.LibrasLibrary.LIMITS.maxBackupBytes) throw new Error('size');
        const next = root.LibrasLibrary.parseBackup(await file.text(), api.C.SIGN_MAP);
        const summary = api.getLang() === 'en'
          ? `${next.done.length} practiced signs, ${next.favorites.length} favorites, ${next.collections.length} collections, ${next.xp} XP.`
          : `${next.done.length} sinais praticados, ${next.favorites.length} favoritos, ${next.collections.length} coleções, ${next.xp} XP.`;
        confirm(t('import_title'), summary + ' ' + t('import_warning'), () => {
          try { api.replaceProgress(next); renderLibrary(true); notify(t('import_ok')); }
          catch (_) { status('library-feedback', t('storage_error'), 'error'); }
        });
      } catch (_) { status('library-feedback', t('import_invalid'), 'error'); }
    });
    document.querySelectorAll('.tab-btn').forEach((button, index, buttons) => {
      button.addEventListener('keydown', (event) => {
        const direction = ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 0;
        const target = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : direction ? (index + direction + buttons.length) % buttons.length : null;
        if (target === null) return;
        event.preventDefault(); api.switchTab(buttons[target].dataset.tab); buttons[target].focus();
      });
    });
    if (new URLSearchParams(root.location.search).get('contact') === '1') openSupport();
    return {refresh, updateHome, syncSign, renderLibrary, card, notify, openSupport, mountAvatar3d};
  }
  root.LibrasExperience = {init, escapeHtml, reportMailto, TEXT};
  if (typeof module !== 'undefined' && module.exports) module.exports = {escapeHtml, reportMailto, TEXT};
})(typeof window !== 'undefined' ? window : globalThis);
