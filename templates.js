const Templates = {
    saude: {
        id: 'saude',
        name: "Saúde & Bem-estar",
        content: {
            title: "O Segredo Revelado: Como Manter a Saúde em Dia com Apenas 5 Minutos Diários",
            subtitle: "Especialistas descobrem método simples que está mudando a vida de milhares de pessoas ao redor do mundo.",
            ctaText: "QUERO CONHECER O MÉTODO",
            ctaLink: "#",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
            disclaimer: "Este site não faz parte do Google ou do Facebook. Além disso, este site NÃO é endossado pelo Google ou Facebook de nenhuma maneira."
        },
        generateHTML: function(data) {
            return this.baseTemplate(data, 'SaúdeVital', 'indigo');
        },
        baseTemplate: function(data, brand, color) {
            return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .cta-button { transition: all 0.3s ease; }
        .cta-button:hover { transform: scale(1.05); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
    </style>
</head>
<body class="bg-slate-50 text-slate-900">
    <nav class="bg-white border-b py-4 px-6">
        <div class="max-w-4xl mx-auto flex justify-between items-center">
            <div class="font-bold text-xl text-${color}-600">${brand}</div>
            <div class="text-xs text-slate-400 uppercase tracking-widest font-semibold">Artigo Patrocinado</div>
        </div>
    </nav>

    <main class="max-w-3xl mx-auto px-6 py-12">
        <article class="space-y-8">
            <header class="space-y-4">
                <h1 class="text-3xl md:text-4xl font-bold leading-tight text-slate-900">
                    ${data.title}
                </h1>
                <p class="text-lg text-slate-600 leading-relaxed">
                    ${data.subtitle}
                </p>
                <div class="flex items-center gap-3 text-sm text-slate-500 border-y py-3">
                    <img src="https://i.pravatar.cc/150?u=author" class="w-8 h-8 rounded-full" alt="Autor">
                    <span>Por <strong>Redação ${brand}</strong></span>
                    <span>•</span>
                    <span>Atualizado em ${new Date().toLocaleDateString('pt-BR')}</span>
                </div>
            </header>

            <div class="rounded-2xl overflow-hidden shadow-lg relative">
                <div class="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    OFERTA POR TEMPO LIMITADO
                </div>
                <img src="${data.image}" class="w-full h-auto" alt="Imagem Principal">
            </div>

            <div class="space-y-2">
                <div class="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <span>Vagas Preenchidas</span>
                    <span>87%</span>
                </div>
                <div class="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                    <div class="bg-indigo-600 h-full w-[87%] rounded-full"></div>
                </div>
            </div>

            <div class="prose prose-slate max-w-none text-slate-700 space-y-6">
                <p>Muitas pessoas buscam diariamente formas de melhorar sua qualidade de vida. Recentemente, novas descobertas têm mostrado caminhos promissores.</p>
                <p>O que antes parecia impossível, agora está ao alcance de todos através de métodos validados e seguros.</p>
                
                <div class="bg-${color}-50 border-l-4 border-${color}-500 p-6 rounded-r-xl my-8">
                    <p class="italic text-${color}-900 font-medium">"A inovação e o cuidado com os detalhes fazem toda a diferença nos resultados finais."</p>
                </div>

                <p>Para quem deseja dar o próximo passo com segurança e eficácia, esta é a oportunidade ideal.</p>
            </div>

            <div class="flex flex-col items-center py-10 space-y-6">
                <a href="${data.ctaLink}" class="cta-button bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-5 px-10 rounded-full text-center w-full md:w-auto shadow-xl">
                    ${data.ctaText}
                </a>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" /></svg>
                    Site Seguro e Verificado
                </p>
            </div>
        </article>
    </main>

    <footer class="bg-slate-900 text-slate-400 py-12 px-6 text-center text-xs space-y-6">
        <div class="max-w-4xl mx-auto space-y-4">
            <div class="flex justify-center gap-6">
                <a href="#" class="hover:text-white transition-colors">Políticas de Privacidade</a>
                <a href="#" class="hover:text-white transition-colors">Termos de Uso</a>
                <a href="#" class="hover:text-white transition-colors">Contato</a>
            </div>
            <p class="max-w-2xl mx-auto leading-relaxed">
                ${data.disclaimer}
            </p>
            <p>&copy; ${new Date().getFullYear()} ${brand}. Todos os direitos reservados.</p>
        </div>
    </footer>
</body>
</html>`;
        }
    },
    emagrecimento: {
        id: 'emagrecimento',
        name: "Emagrecimento",
        content: {
            title: "O Ritual Matinal de 30 Segundos que Está Derretendo Gordura",
            subtitle: "Sem dietas malucas ou horas na academia. Descubra como acelerar seu metabolismo naturalmente.",
            ctaText: "ASSISTIR VÍDEO COMPLETO",
            ctaLink: "#",
            image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
            disclaimer: "Os resultados podem variar de pessoa para pessoa. Consulte seu médico antes de iniciar qualquer programa."
        },
        generateHTML: function(data) {
            return Templates.saude.baseTemplate(data, 'CorpoEmFoco', 'rose');
        }
    },
    renda_extra: {
        id: 'renda_extra',
        name: "Renda Extra",
        content: {
            title: "Como Gerar Renda Extra Usando Apenas o Seu Celular",
            subtitle: "Novo aplicativo permite que brasileiros comuns ganhem de R$ 50 a R$ 200 por dia executando tarefas simples.",
            ctaText: "QUERO ACESSAR O APP",
            ctaLink: "#",
            image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80",
            disclaimer: "Não garantimos ganhos específicos. O sucesso depende do esforço individual e dedicação."
        },
        generateHTML: function(data) {
            return Templates.saude.baseTemplate(data, 'MenteMilionaria', 'emerald');
        }
    }
};
