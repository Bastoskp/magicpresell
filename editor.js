const Editor = {
    currentData: { ...Templates.saude.content },
    
    init() {
        this.loadFromStorage();
        this.bindInputs();
        this.updatePreview();
        this.setupDeviceToggles();
        this.autoSave();
    },

    loadFromStorage() {
        const saved = Storage.load('current_project');
        if (saved) {
            this.currentData = saved;
            // Atualizar valores dos inputs
            Object.keys(saved).forEach(key => {
                const el = document.getElementById(`input-${key === 'ctaText' ? 'cta-text' : key === 'ctaLink' ? 'cta-link' : key}`);
                if (el) el.value = saved[key];
            });
        }
    },

    autoSave() {
        setInterval(() => {
            Storage.save('current_project', this.currentData);
        }, 5000);
    },

    bindInputs() {
        const inputs = [
            { id: 'input-title', key: 'title' },
            { id: 'input-subtitle', key: 'subtitle' },
            { id: 'input-image', key: 'image' },
            { id: 'input-cta-text', key: 'ctaText' },
            { id: 'input-cta-link', key: 'ctaLink' },
            { id: 'input-disclaimer', key: 'disclaimer' }
        ];

        inputs.forEach(input => {
            const el = document.getElementById(input.id);
            if (el) {
                el.addEventListener('input', (e) => {
                    this.currentData[input.key] = e.target.value;
                    this.updatePreview();
                });
            }
        });
    },

    updatePreview() {
        const iframe = document.getElementById('preview-iframe');
        const html = Templates.saude.generateHTML(this.currentData);
        
        // Usando blob para evitar problemas de cross-origin e permitir atualização rápida
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        
        const oldUrl = iframe.src;
        iframe.src = url;
        
        // Limpar URL antiga para evitar vazamento de memória
        if (oldUrl.startsWith('blob:')) {
            setTimeout(() => URL.revokeObjectURL(oldUrl), 100);
        }
    },

    setupDeviceToggles() {
        const btnDesktop = document.getElementById('btn-desktop');
        const btnMobile = document.getElementById('btn-mobile');
        const wrapper = document.getElementById('preview-wrapper');

        btnDesktop.addEventListener('click', () => {
            wrapper.classList.remove('preview-mobile');
            btnDesktop.classList.add('bg-white', 'shadow-sm', 'text-indigo-600');
            btnDesktop.classList.remove('text-slate-500');
            btnMobile.classList.remove('bg-white', 'shadow-sm', 'text-indigo-600');
            btnMobile.classList.add('text-slate-500');
        });

        btnMobile.addEventListener('click', () => {
            wrapper.classList.add('preview-mobile');
            btnMobile.classList.add('bg-white', 'shadow-sm', 'text-indigo-600');
            btnMobile.classList.remove('text-slate-500');
            btnDesktop.classList.remove('bg-white', 'shadow-sm', 'text-indigo-600');
            btnDesktop.classList.add('text-slate-500');
        });
    },

    exportProject() {
        const html = Templates.saude.generateHTML(this.currentData);
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    Editor.init();
    
    document.getElementById('btn-export').addEventListener('click', () => {
        Editor.exportProject();
    });
});
