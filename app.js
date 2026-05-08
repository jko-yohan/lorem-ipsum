(() => {
    const WORDS = [
        'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
        'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
        'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
        'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
        'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
        'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
        'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
        'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'perspiciatis', 'unde',
        'omnis', 'iste', 'natus', 'error', 'voluptatem', 'accusantium', 'doloremque',
        'laudantium', 'totam', 'rem', 'aperiam', 'eaque', 'ipsa', 'quae', 'ab', 'illo',
        'inventore', 'veritatis', 'quasi', 'architecto', 'beatae', 'vitae', 'dicta',
        'explicabo', 'nemo', 'ipsam', 'quia', 'voluptas', 'aspernatur', 'aut', 'odit',
        'fugit', 'consequuntur', 'magni', 'dolores', 'eos', 'ratione', 'sequi', 'nesciunt',
        'neque', 'porro', 'quisquam', 'nihil', 'impedit', 'quo', 'minus', 'quod',
        'maxime', 'placeat', 'facere', 'possimus', 'assumenda', 'repellendus', 'temporibus',
        'quibusdam', 'illum', 'fuga', 'provident', 'similique', 'mollitia', 'animi'
    ];

    const FIRST_SENTENCE = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function randomWord() {
        return WORDS[Math.floor(Math.random() * WORDS.length)];
    }

    function generateSentence() {
        const len = randInt(6, 15);
        const words = [];
        for (let i = 0; i < len; i++) words.push(randomWord());
        words[0] = words[0][0].toUpperCase() + words[0].slice(1);
        return words.join(' ') + '.';
    }

    function generateParagraph() {
        const count = randInt(4, 8);
        const sentences = [];
        for (let i = 0; i < count; i++) sentences.push(generateSentence());
        return sentences.join(' ');
    }

    function generate() {
        const amount = Math.max(1, Math.min(100, parseInt(document.getElementById('amount').value) || 5));
        const type = document.getElementById('type').value;
        const startLorem = document.getElementById('start-lorem').checked;
        let result = '';

        if (type === 'paragraphs') {
            const paras = [];
            for (let i = 0; i < amount; i++) paras.push(generateParagraph());
            if (startLorem) paras[0] = FIRST_SENTENCE + ' ' + paras[0];
            result = paras.join('\n\n');
        } else if (type === 'sentences') {
            const sents = [];
            for (let i = 0; i < amount; i++) sents.push(generateSentence());
            if (startLorem) sents[0] = FIRST_SENTENCE;
            result = sents.join(' ');
        } else {
            const words = [];
            for (let i = 0; i < amount; i++) words.push(randomWord());
            if (startLorem && amount >= 2) { words[0] = 'lorem'; words[1] = 'ipsum'; }
            result = words.join(' ');
        }

        document.getElementById('output').textContent = result;
    }

    document.getElementById('btn-generate').addEventListener('click', generate);
    document.getElementById('btn-copy').addEventListener('click', () => {
        const text = document.getElementById('output').textContent;
        if (text) navigator.clipboard.writeText(text);
    });

    generate();
})();
