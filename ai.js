// AI Copywriting Module
const AI = {
    async generateHeadline(topic) {
        const headlines = {
            'Saúde': [
                "O método natural que está revolucionando o bem-estar",
                "Como manter o equilíbrio em uma rotina agitada",
                "A descoberta científica que mudou a forma de ver a saúde",
                "Especialistas revelam: O segredo da longevidade moderna"
            ],
            'Emagrecimento': [
                "O ritual matinal que acelera o metabolismo naturalmente",
                "Como alcançar seu peso ideal sem dietas restritivas",
                "A verdade sobre a queima de gordura que ninguém te conta",
                "Descubra o método simples para transformar seu corpo"
            ],
            'Renda Extra': [
                "Como construir uma nova fonte de renda no tempo livre",
                "O guia definitivo para lucrar usando apenas a internet",
                "Brasileiros descobrem nova forma de gerar receita extra",
                "Transforme seu conhecimento em um negócio lucrativo"
            ]
        };
        
        const list = headlines[topic] || headlines['Saúde'];
        return list[Math.floor(Math.random() * list.length)];
    },

    async rewriteSafe(text) {
        const replacements = [
            { find: /cura/gi, replace: 'auxilia no processo de' },
            { find: /emagreça \d+kg/gi, replace: 'alcance seus objetivos de peso' },
            { find: /fique rico/gi, replace: 'construa uma nova fonte de renda' },
            { find: /garantido/gi, replace: 'testado por milhares de pessoas' },
            { find: /milagre/gi, replace: 'método inovador' },
            { find: /imediato/gi, replace: 'consistente' },
            { find: /100%/gi, replace: 'altamente' }
        ];
        
        let safeText = text;
        replacements.forEach(r => {
            safeText = safeText.replace(r.find, r.replace);
        });
        return safeText;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const aiBtn = document.getElementById('btn-ai-generate');
    if (aiBtn) {
        aiBtn.addEventListener('click', async () => {
            const titleInput = document.getElementById('input-title');
            const currentVal = titleInput.value;
            aiBtn.innerHTML = 'Gerando...';
            aiBtn.disabled = true;
            
            setTimeout(async () => {
                const newHeadline = await AI.generateHeadline('Saúde');
                titleInput.value = newHeadline;
                titleInput.dispatchEvent(new Event('input'));
                aiBtn.innerHTML = 'Gerar Copy com IA';
                aiBtn.disabled = false;
            }, 1000);
        });
    }
});
