let catalogData = [];
let currentFile = null;
const BASE_PATH = '/fileweber';

async function checkAuth() {
    try {
        const res = await fetch(BASE_PATH + '/api/check-auth');
        const data = await res.json();
        if (!data.authenticated) {
            window.location.href = BASE_PATH + '/login.html';
        }
    } catch (err) {
        window.location.href = BASE_PATH + '/login.html';
    }
}

async function loadCatalog() {
    try {
        const res = await fetch(BASE_PATH + '/api/catalog');
        if (res.status === 401) {
            window.location.href = BASE_PATH + '/login.html';
            return;
        }
        catalogData = await res.json();
        renderCatalog(catalogData);
        populateFolderSelect(catalogData);
    } catch (err) {
        document.getElementById('catalogContainer').innerHTML = '<div class="loading">Failed to load</div>';
    }
}

function getFileIcon(ext) {
    const icons = {
        '.html': '&#x1F4C4;',
        '.htm': '&#x1F4C4;',
        '.pdf': '&#x1F4D5;',
        '.js': '&#x1F4BB;',
        '.css': '&#x1F3A8;',
        '.json': '&#x2699;',
        '.md': '&#x1F4DD;',
        '.txt': '&#x1F4DD;',
        '.png': '&#x1F5BC;',
        '.jpg': '&#x1F5BC;',
        '.jpeg': '&#x1F5BC;',
        '.gif': '&#x1F5BC;',
        '.svg': '&#x1F5BC;'
    };
    return icons[ext] || '&#x1F4C1;';
}

function renderCatalog(items, container = null, searchTerm = '') {
    if (!container) {
        container = document.getElementById('catalogContainer');
        container.innerHTML = '';
    }

    for (const item of items) {
        if (item.type === 'directory') {
            const folderEl = document.createElement('div');
            folderEl.className = 'tree-item tree-folder';

            const header = document.createElement('div');
            header.className = 'tree-folder-header';
            header.innerHTML = `
                <span class="icon">&#x25B6;</span>
                <span class="name">&#x1F4C2; ${escapeHtml(item.name)}</span>
            `;
            header.addEventListener('click', () => {
                folderEl.classList.toggle('open');
            });

            const children = document.createElement('div');
            children.className = 'tree-folder-children';

            folderEl.appendChild(header);
            folderEl.appendChild(children);
            container.appendChild(folderEl);

            renderCatalog(item.children, children, searchTerm);
        } else {
            if (searchTerm && !item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                !item.path.toLowerCase().includes(searchTerm.toLowerCase())) {
                continue;
            }

            const fileEl = document.createElement('div');
            fileEl.className = 'tree-file';
            fileEl.dataset.path = item.path;
            fileEl.dataset.ext = item.ext;

            const icon = document.createElement('span');
            icon.className = 'icon';
            icon.innerHTML = getFileIcon(item.ext);

            const name = document.createElement('span');
            name.className = 'name';
            name.textContent = item.name;
            name.title = item.path;

            const actions = document.createElement('span');
            actions.className = 'file-actions';

            const moveBtn = document.createElement('button');
            moveBtn.className = 'action-btn';
            moveBtn.innerHTML = '&#x2195;';
            moveBtn.title = 'Action';
            moveBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openMoveModal(item);
            });
            actions.appendChild(moveBtn);

            if (item.ext !== '.html' && item.ext !== '.htm') {
                const downloadBtn = document.createElement('button');
                downloadBtn.className = 'action-btn';
                downloadBtn.textContent = '↓';
                downloadBtn.title = 'Download';
                downloadBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    downloadFile(item.path);
                });
                actions.appendChild(downloadBtn);
            }

            fileEl.appendChild(icon);
            fileEl.appendChild(name);
            fileEl.appendChild(actions);

            fileEl.addEventListener('click', () => {
                openFile(item);
            });

            container.appendChild(fileEl);
        }
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function openFile(item) {
    const allFiles = document.querySelectorAll('.tree-file');
    allFiles.forEach(f => f.classList.remove('active'));

    const fileEl = document.querySelector(`.tree-file[data-path="${CSS.escape(item.path)}"]`);
    if (fileEl) fileEl.classList.add('active');

    currentFile = item;
    localStorage.setItem('lastFile', item.path);

    const welcomeMsg = document.getElementById('welcomeMsg');
    const contentFrame = document.getElementById('contentFrame');

    if (isMobile()) {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.add('collapsed');
        document.getElementById('toggleSidebar').style.display = 'flex';
        document.getElementById('sidebarOverlay').style.display = 'none';
    }

    if (item.ext === '.html' || item.ext === '.htm') {
        welcomeMsg.style.display = 'none';
        contentFrame.style.display = 'block';
        contentFrame.src = BASE_PATH + '/resource/' + encodeFilePath(item.path);
    } else if (item.ext === '.pdf') {
        window.open(BASE_PATH + '/resource/' + encodeFilePath(item.path), '_blank');
    } else {
        downloadFile(item.path);
    }
}

function encodeFilePath(filePath) {
    return filePath.split('/').map(segment => encodeURIComponent(segment)).join('/');
}

function downloadFile(filePath) {
    const a = document.createElement('a');
    a.href = BASE_PATH + '/resource/' + encodeFilePath(filePath) + '?download=true';
    a.download = '';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function showWelcome() {
    const welcomeMsg = document.getElementById('welcomeMsg');
    const contentFrame = document.getElementById('contentFrame');

    welcomeMsg.style.display = 'flex';
    contentFrame.style.display = 'none';
    contentFrame.src = '';
    currentFile = null;

    const allFiles = document.querySelectorAll('.tree-file');
    allFiles.forEach(f => f.classList.remove('active'));
}

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    let debounceTimer;

    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const term = searchInput.value.trim();
            renderCatalog(catalogData, null, term);
        }, 300);
    });
}

function populateFolderSelect(items, prefix = '', selectId = 'folderSelect') {
    const select = document.getElementById(selectId);
    if (prefix === '') {
        select.innerHTML = '<option value="">Root (/)</option>';
    }

    for (const item of items) {
        if (item.type === 'directory') {
            const option = document.createElement('option');
            option.value = item.path;
            option.textContent = prefix + item.name + '/';
            select.appendChild(option);
            populateFolderSelect(item.children, prefix + item.name + '/', selectId);
        }
    }
}

let moveTargetFile = null;

function openMoveModal(item) {
    moveTargetFile = item;
    const moveModal = document.getElementById('moveModal');
    const moveFileName = document.getElementById('moveFileName');
    const moveResult = document.getElementById('moveResult');
    const moveFolderSelect = document.getElementById('moveFolderSelect');
    const moveNewFolderInput = document.getElementById('moveNewFolderInput');

    moveFileName.textContent = `Action: ${item.name}`;
    moveFileName.title = item.path;
    moveResult.textContent = '';
    moveResult.className = 'upload-result';
    moveNewFolderInput.value = '';

    populateFolderSelect(catalogData, '', 'moveFolderSelect');

    const currentDir = item.path.includes('/') ? item.path.substring(0, item.path.lastIndexOf('/')) : '';
    moveFolderSelect.value = currentDir;

    moveModal.style.display = 'flex';
}

function initMove() {
    const moveModal = document.getElementById('moveModal');
    const moveModalClose = document.getElementById('moveModalClose');
    const moveCancel = document.getElementById('moveCancel');
    const moveConfirm = document.getElementById('moveConfirm');
    const moveDelete = document.getElementById('moveDelete');
    const moveIgnore = document.getElementById('moveIgnore');
    const moveResult = document.getElementById('moveResult');

    moveModalClose.addEventListener('click', () => {
        moveModal.style.display = 'none';
    });

    moveCancel.addEventListener('click', () => {
        moveModal.style.display = 'none';
    });

    moveModal.addEventListener('click', (e) => {
        if (e.target === moveModal) {
            moveModal.style.display = 'none';
        }
    });

    moveIgnore.addEventListener('click', async () => {
        if (!moveTargetFile) return;

        moveIgnore.disabled = true;
        moveResult.textContent = '';

        try {
            const res = await fetch(BASE_PATH + '/api/ignore', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filePath: moveTargetFile.path })
            });
            const data = await res.json();
            if (data.success) {
                moveResult.textContent = 'Ignored!';
                moveResult.className = 'upload-result success';
                loadCatalog();
                if (currentFile && currentFile.path === moveTargetFile.path) {
                    localStorage.removeItem('lastFile');
                    showWelcome();
                }
                setTimeout(() => {
                    moveModal.style.display = 'none';
                }, 800);
            } else {
                moveResult.textContent = data.error || 'Ignore failed';
                moveResult.className = 'upload-result error';
            }
        } catch (err) {
            moveResult.textContent = 'Ignore failed';
            moveResult.className = 'upload-result error';
        }

        moveIgnore.disabled = false;
    });

    moveDelete.addEventListener('click', async () => {
        if (!moveTargetFile) return;

        if (!confirm(`Delete "${moveTargetFile.name}"? This cannot be undone.`)) {
            return;
        }

        moveDelete.disabled = true;
        moveResult.textContent = '';

        try {
            const res = await fetch(BASE_PATH + '/api/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filePath: moveTargetFile.path })
            });
            const data = await res.json();
            if (data.success) {
                moveResult.textContent = 'Deleted!';
                moveResult.className = 'upload-result success';
                loadCatalog();
                localStorage.removeItem('lastFile');
                showWelcome();
                setTimeout(() => {
                    moveModal.style.display = 'none';
                }, 800);
            } else {
                moveResult.textContent = data.error || 'Delete failed';
                moveResult.className = 'upload-result error';
            }
        } catch (err) {
            moveResult.textContent = 'Delete failed';
            moveResult.className = 'upload-result error';
        }

        moveDelete.disabled = false;
    });

    const moveDownload = document.getElementById('moveDownload');
    moveDownload.addEventListener('click', () => {
        if (!moveTargetFile) return;
        downloadFile(moveTargetFile.path);
        moveResult.textContent = 'Download started!';
        moveResult.className = 'upload-result success';
    });

    moveConfirm.addEventListener('click', async () => {
        if (!moveTargetFile) return;

        const moveFolderSelect = document.getElementById('moveFolderSelect');
        const moveNewFolderInput = document.getElementById('moveNewFolderInput');

        let targetDir = moveFolderSelect.value;
        const newFolder = moveNewFolderInput.value.trim();
        if (newFolder) {
            targetDir = targetDir ? targetDir + '/' + newFolder : newFolder;
        }

        const currentDir = moveTargetFile.path.includes('/')
            ? moveTargetFile.path.substring(0, moveTargetFile.path.lastIndexOf('/'))
            : '';

        if (targetDir === currentDir) {
            moveResult.textContent = 'Already in this folder';
            moveResult.className = 'upload-result error';
            return;
        }

        moveConfirm.disabled = true;
        moveResult.textContent = '';

        try {
            const res = await fetch(BASE_PATH + '/api/move', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filePath: moveTargetFile.path, targetDir })
            });
            const data = await res.json();
            if (data.success) {
                moveResult.textContent = 'Action success!';
                moveResult.className = 'upload-result success';
                loadCatalog();
                localStorage.removeItem('lastFile');
                showWelcome();
                setTimeout(() => {
                    moveModal.style.display = 'none';
                }, 1000);
            } else {
                moveResult.textContent = data.error || 'Action failed';
                moveResult.className = 'upload-result error';
            }
        } catch (err) {
            moveResult.textContent = 'Action failed';
            moveResult.className = 'upload-result error';
        }

        moveConfirm.disabled = false;
    });
}

async function loadIgnoredList() {
    const ignoredSection = document.getElementById('ignoredSection');
    const ignoredList = document.getElementById('ignoredList');

    try {
        const res = await fetch(BASE_PATH + '/api/ignored');
        const ignored = await res.json();

        if (ignored.length === 0) {
            ignoredSection.style.display = 'none';
            return;
        }

        ignoredSection.style.display = 'block';
        ignoredList.innerHTML = '';

        for (const filePath of ignored) {
            const item = document.createElement('div');
            item.className = 'ignored-item';

            const name = document.createElement('span');
            name.className = 'ignored-name';
            name.textContent = filePath;

            const unignoreBtn = document.createElement('button');
            unignoreBtn.className = 'btn-unignore';
            unignoreBtn.textContent = 'Unignore';
            unignoreBtn.addEventListener('click', async () => {
                unignoreBtn.disabled = true;
                try {
                    const res = await fetch(BASE_PATH + '/api/unignore', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ filePath })
                    });
                    const data = await res.json();
                    if (data.success) {
                        loadCatalog();
                        loadIgnoredList();
                    }
                } catch (err) {
                    unignoreBtn.disabled = false;
                }
            });

            item.appendChild(name);
            item.appendChild(unignoreBtn);
            ignoredList.appendChild(item);
        }
    } catch (err) {
        ignoredSection.style.display = 'none';
    }
}

function initUpload() {
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadModal = document.getElementById('uploadModal');
    const modalClose = document.getElementById('modalClose');
    const uploadCancel = document.getElementById('uploadCancel');
    const uploadConfirm = document.getElementById('uploadConfirm');
    const fileInput = document.getElementById('fileInput');
    const folderSelect = document.getElementById('folderSelect');
    const newFolderInput = document.getElementById('newFolderInput');
    const uploadProgress = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const uploadResult = document.getElementById('uploadResult');

    uploadBtn.addEventListener('click', () => {
        uploadModal.style.display = 'flex';
        fileInput.value = '';
        newFolderInput.value = '';
        uploadResult.textContent = '';
        uploadResult.className = 'upload-result';
        uploadProgress.style.display = 'none';
        loadCatalog();
        loadIgnoredList();
    });

    modalClose.addEventListener('click', () => {
        uploadModal.style.display = 'none';
    });

    uploadCancel.addEventListener('click', () => {
        uploadModal.style.display = 'none';
    });

    uploadModal.addEventListener('click', (e) => {
        if (e.target === uploadModal) {
            uploadModal.style.display = 'none';
        }
    });

    uploadConfirm.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) {
            uploadResult.textContent = 'Please select a file';
            uploadResult.className = 'upload-result error';
            return;
        }

        let targetDir = folderSelect.value;
        const newFolder = newFolderInput.value.trim();
        if (newFolder) {
            targetDir = targetDir ? targetDir + '/' + newFolder : newFolder;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('targetDir', targetDir);

        uploadProgress.style.display = 'block';
        uploadResult.textContent = '';
        uploadConfirm.disabled = true;

        try {
            const xhr = new XMLHttpRequest();
            xhr.open('POST', BASE_PATH + '/api/upload', true);

            xhr.upload.addEventListener('progress', (e) => {
                if (e.lengthComputable) {
                    const percent = Math.round((e.loaded / e.total) * 100);
                    progressFill.style.width = percent + '%';
                    progressText.textContent = `Uploading... ${percent}%`;
                }
            });

            xhr.onload = () => {
                uploadConfirm.disabled = false;
                if (xhr.status === 200) {
                    const data = JSON.parse(xhr.responseText);
                    uploadResult.textContent = `Upload success: ${data.filename}`;
                    uploadResult.className = 'upload-result success';
                    loadCatalog();
                    setTimeout(() => {
                        uploadModal.style.display = 'none';
                    }, 1500);
                } else {
                    const data = JSON.parse(xhr.responseText);
                    uploadResult.textContent = data.error || 'Upload failed';
                    uploadResult.className = 'upload-result error';
                }
            };

            xhr.onerror = () => {
                uploadConfirm.disabled = false;
                uploadResult.textContent = 'Upload failed';
                uploadResult.className = 'upload-result error';
            };

            xhr.send(formData);
        } catch (err) {
            uploadConfirm.disabled = false;
            uploadResult.textContent = 'Upload failed';
            uploadResult.className = 'upload-result error';
        }
    });
}

function initLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', async () => {
        try {
            await fetch(BASE_PATH + '/api/logout', { method: 'POST' });
            window.location.href = BASE_PATH + '/login.html';
        } catch (err) {}
    });
}

function isMobile() {
    return window.innerWidth < 768;
}

function initSidebarToggle() {
    const toggleBtn = document.getElementById('toggleSidebar');
    const collapseBtn = document.getElementById('collapseBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const content = document.getElementById('contentArea');

    function openSidebar() {
        sidebar.classList.remove('collapsed');
        toggleBtn.style.display = 'none';
        if (isMobile()) overlay.style.display = 'block';
    }

    function closeSidebar() {
        sidebar.classList.add('collapsed');
        toggleBtn.style.display = 'flex';
        overlay.style.display = 'none';
    }

    sidebar.classList.add('collapsed');
    toggleBtn.style.display = 'flex';

    toggleBtn.addEventListener('click', openSidebar);
    collapseBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    content.addEventListener('click', (e) => {
        if (isMobile() && !sidebar.classList.contains('collapsed')) {
            closeSidebar();
        }
    });

    let touchStartX = 0;
    sidebar.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    sidebar.addEventListener('touchmove', (e) => {
        const dx = e.touches[0].clientX - touchStartX;
        if (dx < -50) {
            closeSidebar();
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (isMobile()) {
            sidebar.classList.add('collapsed');
            toggleBtn.style.display = 'flex';
            overlay.style.display = 'none';
        }
    });
}

function restoreLastFile() {
    const lastFile = localStorage.getItem('lastFile');
    if (!lastFile) return;

    const fileEl = document.querySelector(`.tree-file[data-path="${CSS.escape(lastFile)}"]`);
    if (!fileEl) return;

    let parent = fileEl.parentElement;
    while (parent && parent.id !== 'catalogContainer') {
        if (parent.classList.contains('tree-folder')) {
            parent.classList.add('open');
        }
        parent = parent.parentElement;
    }

    fileEl.click();
}

async function init() {
    await checkAuth();
    await loadCatalog();
    initSearch();
    initUpload();
    initMove();
    initLogout();
    initSidebarToggle();
    restoreLastFile();
}

document.addEventListener('DOMContentLoaded', init);
