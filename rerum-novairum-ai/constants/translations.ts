import { Language, Translations } from '../types';

export const translations: Record<Language, Translations> = {
  [Language.FR]: {
    nav: {
      inspiration: "Inspiration",
      about: "Qui sommes-nous",
      project: "Le Projet",
    },
    topBanner: "Première initiative mondiale des entrepreneurs chrétiens sur l’IA",
    hero: {
      title: "PENSER L'IA AVEC L'ESPRIT DU CHRIST",
      subtitle: "Un appel aux entrepreneurs et dirigeants pour façonner une technologie au service de l'humanité, inspiré par la pensée sociale chrétienne.",
      cta: "Contribuer",
    },
    quote: {
      author: "Pape Léon XIV",
      text: "L'Église offre à tous le trésor de son enseignement social en réponse à une autre révolution industrielle et aux développements dans le domaine de l'IA qui posent de nouveaux défis pour la défense de la dignité humaine, de la justice et du travail.",
    },
    sections: [
      {
        title: "Qui sommes-nous ?",
        content: "Nous sommes un collectif d'entrepreneurs, d'innovateurs, de théologiens et de dirigeants d'entreprise, unis par une foi commune et la conviction que l'IA doit être guidée par les principes de la doctrine sociale de l'Église.<br/><br/>Le projet est porté par le Professeur <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> et <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, serial entrepreneurs & co-fondateurs de l'initiative.",
      },
      {
        id: 'the-project',
        title: "Pourquoi cette initiative ?",
        content: "Face à la révolution de l'IA, un vide spirituel et éthique menace de détourner cette technologie de sa vocation au service du bien commun.<br/><br/>L'initiative Rerum Novairum naît de l'urgence de combler ce vide en mobilisant les entrepreneurs et leaders chrétiens du monde entier.",
      },
      {
        title: "Les enjeux que nous adressons",
        content: [
          "Ancrer le développement de l'IA dans un <strong>cadre éthique chrétien</strong>.",
          "Promouvoir une IA qui respecte la <strong>dignité humaine</strong> et la <strong>création</strong>.",
          "Fédérer une <strong>communauté mondiale</strong> de leaders engagés.",
          "Influencer les <strong>débats mondiaux</strong> sur la gouvernance de l'IA.",
        ],
      },
      {
        title: "La question centrale",
        content: "Comment, en tant que leaders et entrepreneurs chrétiens, pouvons-nous et devons-nous orienter la révolution de l'IA pour qu'elle serve la gloire de Dieu et le bien de toute l'humanité ?",
      },
      {
        title: "Contexte et enjeux",
        content: "Nous vivons un moment charnière de l'histoire. L'intelligence artificielle n'est pas seulement un outil, mais une force qui redéfinit notre monde, notre travail, et notre humanité même. La pensée sociale chrétienne, riche de siècles de sagesse, offre une boussole indispensable pour naviguer ces eaux inconnues.",
      },
      {
        title: "Un message universel",
        content: "Notre appel dépasse les frontières confessionnelles. Il s'adresse à tous les hommes et femmes de bonne volonté qui croient en une technologie au service de la personne humaine. Rejoignez notre réseau de leaders pour échanger et agir.",
        link: { text: "Suivez-nous sur LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "Nos partenaires et fondateurs",
    },
    form: {
      title: "Rejoignez le mouvement, contribuez à notre manifeste",
    },
    footer: {
      mission: {
        title: "Notre mission",
        text: "Inspirer et équiper les leaders pour construire un avenir où l'IA sert la dignité humaine, le bien commun et la gloire de Dieu.",
      },
      contact: {
        title: "Rester en contact",
        text: "Suivez notre initiative sur les réseaux sociaux et <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">inscrivez-vous à notre newsletter</a> pour ne rien manquer.",
      },
    },
  },
  [Language.EN]: {
    nav: {
      inspiration: "Inspiration",
      about: "Who We Are",
      project: "The Project",
    },
    topBanner: "First global initiative of Christian entrepreneurs on AI",
    hero: {
      title: "THINKING AI WITH THE MIND OF CHRIST",
      subtitle: "A call to entrepreneurs and leaders to shape technology for the service of humanity, inspired by Christian social thought.",
      cta: "Contribute",
    },
    quote: {
      author: "Pope Leo XIV",
      text: "The Church offers to everyone the treasury of her social teaching in response to another industrial revolution and to developments in the field of AI that pose new challenges for the defence of human dignity, justice and labour.",
    },
    sections: [
      {
        title: "Who we are",
        content: "We are a collective of entrepreneurs, innovators, theologians, and business leaders, united by a common faith and the conviction that AI must be guided by the principles of the social doctrine of the Church.<br/><br/>The project is led by Professor <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> and <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, serial entrepreneurs & co-founders of the initiative.",
      },
      {
        id: 'the-project',
        title: "Why this initiative?",
        content: "Faced with the AI revolution, a spiritual and ethical void threatens to divert this technology from its vocation to serve the common good.<br/><br/>The Rerum Novairum initiative was born out of the urgency to fill this void by mobilizing Christian entrepreneurs and leaders worldwide.",
      },
      {
        title: "The issues we address",
        content: [
          "Anchor AI development in a <strong>Christian ethical framework</strong>.",
          "Promote an AI that respects <strong>human dignity</strong> and <strong>creation</strong>.",
          "Unite a <strong>global community</strong> of committed leaders.",
          "Influence <strong>global debates</strong> on AI governance.",
        ],
      },
      {
        title: "The central question",
        content: "How, as Christian leaders and entrepreneurs, can we and should we guide the AI revolution so that it serves the glory of God and the good of all humanity?",
      },
      {
        title: "Context and challenges",
        content: "We are living in a pivotal moment in history. Artificial intelligence is not just a tool, but a force that is redefining our world, our work, and our very humanity. Christian social thought, rich with centuries of wisdom, offers an indispensable compass to navigate these unknown waters.",
      },
      {
        title: "A universal message",
        content: "Our call extends beyond denominational boundaries. It is addressed to all men and women of goodwill who believe in technology at the service of the human person. Join our network of leaders to exchange and act.",
        link: { text: "Follow us on LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "Our partners and founders",
    },
    form: {
      title: "Join the movement, contribute to our manifesto",
    },
    footer: {
      mission: {
        title: "Our Mission",
        text: "To inspire and equip leaders to build a future where AI serves human dignity, the common good, and the glory of God.",
      },
      contact: {
        title: "Stay in touch",
        text: "Follow our initiative on social media and <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">subscribe to our newsletter</a> to stay updated.",
      },
    },
  },
  [Language.ES]: {
    nav: {
      inspiration: "Inspiración",
      about: "Quiénes Somos",
      project: "El Proyecto",
    },
    topBanner: "Primera iniciativa mundial de empresarios cristianos sobre IA",
    hero: {
      title: "PENSAR LA IA CON LA MENTE DE CRISTO",
      subtitle: "Un llamado a empresarios y líderes para dar forma a una tecnología al servicio de la humanidad, inspirada en el pensamiento social cristiano.",
      cta: "Contribuir",
    },
    quote: {
      author: "Papa León XIV",
      text: "La Iglesia ofrece a todos el tesoro de su doctrina social en respuesta a otra revolución industrial y a los desarrollos en el campo de la IA que plantean nuevos desafíos para la defensa de la dignidad humana, la justicia y el trabajo.",
    },
    sections: [
      {
        title: "Quiénes somos",
        content: "Somos un colectivo de empresarios, innovadores, teólogos y líderes empresariales, unidos por una fe común y la convicción de que la IA debe ser guiada por los principios de la doctrina social de la Iglesia.<br/><br/>El proyecto está liderado por el Profesor <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> y <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, emprendedores en serie y cofundadores de la iniciativa.",
      },
      {
        id: 'the-project',
        title: "¿Por qué esta iniciativa?",
        content: "Ante la revolución de la IA, un vacío espiritual y ético amenaza con desviar esta tecnología de su vocación de servicio al bien común.<br/><br/>La iniciativa Rerum Novairum nace de la urgencia de llenar este vacío movilizando a empresarios y líderes cristianos de todo el mundo.",
      },
      {
        title: "Los temas que abordamos",
        content: [
          "Anclar el desarrollo de la IA en un <strong>marco ético cristiano</strong>.",
          "Promover una IA que respete la <strong>dignidad humana</strong> y la <strong>creación</strong>.",
          "Unir a una <strong>comunidad mundial</strong> de líderes comprometidos.",
          "Influir en los <strong>debates mundiales</strong> sobre la gobernanza de la IA.",
        ],
      },
      {
        title: "La cuestión central",
        content: "¿Cómo, como líderes y empresarios cristianos, podemos y debemos guiar la revolución de la IA para que sirva a la gloria de Dios y al bien de toda la humanidad?",
      },
      {
        title: "Contexto y desafíos",
        content: "Vivimos un momento crucial en la historia. La inteligencia artificial no es solo una herramienta, sino una fuerza que está redefiniendo nuestro mundo, nuestro trabajo y nuestra propia humanidad. El pensamiento social cristiano, rico en siglos de sabiduría, ofrece una brújula indispensable para navegar estas aguas desconocidas.",
      },
      {
        title: "Un mensaje universal",
        content: "Nuestro llamado trasciende las fronteras confesionales. Se dirige a todos los hombres y mujeres de buena voluntad que creen en una tecnología al servicio de la persona humana. Únase a nuestra red de líderes para intercambiar y actuar.",
        link: { text: "Síguenos en LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "Nuestros socios y fundadores",
    },
    form: {
      title: "Únase al movimiento, contribuya a nuestro manifiesto",
    },
    footer: {
      mission: {
        title: "Nuestra Misión",
        text: "Inspirar y equipar a los líderes para construir un futuro donde la IA sirva a la dignidad humana, el bien común y la gloria de Dios.",
      },
      contact: {
        title: "Mantente en contacto",
        text: "Siga nuestra iniciativa en las redes sociales y <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">suscríbase a nuestro boletín</a> para no perderse nada.",
      },
    },
  },
    [Language.IT]: {
    nav: {
      inspiration: "Ispirazione",
      about: "Chi Siamo",
      project: "Il Progetto",
    },
    topBanner: "Prima iniziativa globale di imprenditori cristiani sull'IA",
    hero: {
      title: "PENSARE L'IA CON LA MENTE DI CRISTO",
      subtitle: "Un appello a imprenditori e leader per plasmare una tecnologia al servizio dell'umanità, ispirata al pensiero sociale cristiano.",
      cta: "Contribuisci",
    },
    quote: {
      author: "Papa Leone XIV",
      text: "La Chiesa offre a tutti il tesoro del suo insegnamento sociale in risposta a un'altra rivoluzione industriale e agli sviluppi nel campo dell'IA che pongono nuove sfide per la difesa della dignità umana, della giustizia e del lavoro.",
    },
    sections: [
      {
        title: "Chi siamo",
        content: "Siamo un collettivo di imprenditori, innovatori, teologi e leader aziendali, uniti da una fede comune e dalla convinzione che l'IA debba essere guidata dai principi della dottrina sociale della Chiesa.<br/><br/>Il progetto è guidato dal Professor <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> e <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, imprenditori seriali e co-fondatori dell'iniziativa.",
      },
      {
        id: 'the-project',
        title: "Perché questa iniziativa?",
        content: "Di fronte alla rivoluzione dell'IA, un vuoto spirituale ed etico minaccia di deviare questa tecnologia dalla sua vocazione al servizio del bene comune.<br/><br/>L'iniziativa Rerum Novairum nasce dall'urgenza di colmare questo vuoto mobilitando imprenditori e leader cristiani di tutto il mondo.",
      },
      {
        title: "Le questioni che affrontiamo",
        content: [
          "Ancorare lo sviluppo dell'IA in un <strong>quadro etico cristiano</strong>.",
          "Promuovere un'IA che rispetti la <strong>dignità umana</strong> e la <strong>creazione</strong>.",
          "Unire una <strong>comunità globale</strong> di leader impegnati.",
          "Influenzare i <strong>dibattiti globali</strong> sulla governance dell'IA.",
        ],
      },
      {
        title: "La questione centrale",
        content: "Come, in quanto leader e imprenditori cristiani, possiamo e dobbiamo orientare la rivoluzione dell'IA affinché serva la gloria di Dio e il bene di tutta l'umanità?",
      },
      {
        title: "Contesto e sfide",
        content: "Stiamo vivendo un momento cruciale della storia. L'intelligenza artificiale non è solo uno strumento, ma una forza che sta ridefinendo il nostro mondo, il nostro lavoro e la nostra stessa umanità. Il pensiero sociale cristiano, ricco di secoli di saggezza, offre una bussola indispensabile per navigare in queste acque sconosciute.",
      },
      {
        title: "Un messaggio universale",
        content: "Il nostro appello va oltre i confini confessionali. Si rivolge a tutti gli uomini e le donne di buona volontà che credono in una tecnologia al servizio della persona umana. Unisciti alla nostra rete di leader per scambiare e agire.",
        link: { text: "Seguici su LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "I nostri partner e fondatori",
    },
    form: {
      title: "Unisciti al movimento, contribuisci al nostro manifesto",
    },
    footer: {
      mission: {
        title: "La nostra missione",
        text: "Ispirare e attrezzare i leader per costruire un futuro in cui l'IA serva la dignità umana, il bene comune e la gloria di Dio.",
      },
      contact: {
        title: "Rimani in contatto",
        text: "Segui la nostra iniziativa sui social media e <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">iscriviti alla nostra newsletter</a> per non perderti nulla.",
      },
    },
  },
  [Language.PT]: {
    nav: {
      inspiration: "Inspiração",
      about: "Quem Somos",
      project: "O Projeto",
    },
    topBanner: "Primeira iniciativa global de empresários cristãos em IA",
    hero: {
      title: "PENSAR A IA COM A MENTE DE CRISTO",
      subtitle: "Um chamado a empresários e líderes para moldar a tecnologia a serviço da humanidade, inspirado pelo pensamento social cristão.",
      cta: "Contribuir",
    },
    quote: {
      author: "Papa Leão XIV",
      text: "A Igreja oferece a todos o tesouro de sua doutrina social em resposta a outra revolução industrial e aos desenvolvimentos no campo da IA que representam novos desafios para a defesa da dignidade humana, da justiça e do trabalho.",
    },
    sections: [
      {
        title: "Quem somos",
        content: "Somos um coletivo de empresários, inovadores, teólogos e líderes empresariais, unidos por uma fé comum e pela convicção de que a IA deve ser guiada pelos princípios da doutrina social da Igreja.<br/><br/>O projeto é liderado pelo Professor <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> e <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, empreendedores em série e co-fundadores da iniciativa.",
      },
      {
        id: 'the-project',
        title: "Por que esta iniciativa?",
        content: "Diante da revolução da IA, um vácuo espiritual e ético ameaça desviar essa tecnologia de sua vocação de servir ao bem comum.<br/><br/>A iniciativa Rerum Novairum nasce da urgência de preencher esse vácuo, mobilizando empresários e líderes cristãos de todo o mundo.",
      },
      {
        title: "As questões que abordamos",
        content: [
          "Ancorar o desenvolvimento da IA em um <strong>quadro ético cristão</strong>.",
          "Promover uma IA que respeite a <strong>dignidade humana</strong> e a <strong>criação</strong>.",
          "Unir uma <strong>comunidade global</strong> de líderes engajados.",
          "Influenciar os <strong>debates globais</strong> sobre a governança da IA.",
        ],
      },
      {
        title: "A questão central",
        content: "Como, enquanto líderes e empresários cristãos, podemos e devemos orientar a revolução da IA para que ela sirva à glória de Deus e ao bem de toda a humanidade?",
      },
      {
        title: "Contexto e desafios",
        content: "Vivemos um momento crucial na história. A inteligência artificial não é apenas uma ferramenta, mas uma força que está redefinindo nosso mundo, nosso trabalho e nossa própria humanidade. O pensamento social cristão, rico em séculos de sabedoria, oferece uma bússola indispensável para navegar nessas águas desconhecidas.",
      },
      {
        title: "Uma mensagem universal",
        content: "Nosso chamado ultrapassa as fronteiras confessionais. Dirige-se a todos os homens e mulheres de boa vontade que acreditam em uma tecnologia a serviço da pessoa humana. Junte-se à nossa rede de líderes para trocar ideias e agir.",
        link: { text: "Siga-nos no LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "Nossos parceiros e fundadores",
    },
    form: {
      title: "Junte-se ao movimento, contribua para o nosso manifesto",
    },
    footer: {
      mission: {
        title: "Nossa Missão",
        text: "Inspirar e capacitar líderes para construir um futuro onde a IA sirva à dignidade humana, ao bem comum e à glória de Deus.",
      },
      contact: {
        title: "Mantenha contato",
        text: "Siga nossa iniciativa nas redes sociais e <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">assine nossa newsletter</a> para não perder nada.",
      },
    },
  },
  [Language.DE]: {
    nav: {
      inspiration: "Inspiration",
      about: "Wer Wir Sind",
      project: "Das Projekt",
    },
    topBanner: "Erste globale Initiative christlicher Unternehmer zur KI",
    hero: {
      title: "KI MIT DEM GEIST CHRISTI DENKEN",
      subtitle: "Ein Aufruf an Unternehmer und Führungskräfte, Technologie im Dienst der Menschheit zu gestalten, inspiriert von der christlichen Soziallehre.",
      cta: "Beitragen",
    },
    quote: {
      author: "Papst Leo XIV",
      text: "Die Kirche bietet allen den Schatz ihrer Soziallehre als Antwort auf eine weitere industrielle Revolution und auf Entwicklungen im Bereich der KI, die neue Herausforderungen für die Verteidigung der Menschenwürde, der Gerechtigkeit und der Arbeit darstellen.",
    },
    sections: [
      {
        title: "Wer wir sind",
        content: "Wir sind ein Kollektiv von Unternehmern, Innovatoren, Theologen und Wirtschaftsführern, vereint durch einen gemeinsamen Glauben und die Überzeugung, dass die KI von den Prinzipien der Soziallehre der Kirche geleitet werden muss.<br/><br/>Das Projekt wird von Professor <a href='https://www.linkedin.com/in/ederocquigny/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Etienne de Rocquigny</a> und <a href='https://www.linkedin.com/in/augustin-destremau-99062680/' target='_blank' rel='noopener noreferrer' class='font-semibold text-gray-300 hover:text-white underline'>Augustin Destremau</a>, Serienunternehmern und Mitbegründern der Initiative, geleitet.",
      },
      {
        id: 'the-project',
        title: "Warum diese Initiative?",
        content: "Angesichts der KI-Revolution droht ein spirituelles und ethisches Vakuum, diese Technologie von ihrer Berufung zum Dienst am Gemeinwohl abzubringen.<br/><br/>Die Rerum Novairum Initiative entsteht aus der Dringlichkeit, dieses Vakuum zu füllen, indem sie christliche Unternehmer und Führungskräfte weltweit mobilisiert.",
      },
      {
        title: "Die Themen, die wir ansprechen",
        content: [
          "Die KI-Entwicklung in einem <strong>christlich-ethischen Rahmen</strong> verankern.",
          "Eine KI fördern, die die <strong>Menschenwürde</strong> und die <strong>Schöpfung</strong> respektiert.",
          "Eine <strong>globale Gemeinschaft</strong> engagierter Führungskräfte vereinen.",
          "<strong>Globale Debatten</strong> über die KI-Governance beeinflussen.",
        ],
      },
      {
        title: "Die zentrale Frage",
        content: "Wie können und sollen wir als christliche Führungskräfte und Unternehmer die KI-Revolution so lenken, dass sie dem Ruhm Gottes und dem Wohl der gesamten Menschheit dient?",
      },
      {
        title: "Kontext und Herausforderungen",
        content: "Wir leben in einem entscheidenden Moment der Geschichte. Künstliche Intelligenz ist nicht nur ein Werkzeug, sondern eine Kraft, die unsere Welt, unsere Arbeit und unsere Menschlichkeit selbst neu definiert. Die christliche Soziallehre, reich an jahrhundertelanger Weisheit, bietet einen unverzichtbaren Kompass, um in diesen unbekannten Gewässern zu navigieren.",
      },
      {
        title: "Eine universelle Botschaft",
        content: "Unser Aufruf geht über konfessionelle Grenzen hinaus. Er richtet sich an alle Männer und Frauen guten Willens, die an eine Technologie im Dienste des Menschen glauben. Treten Sie unserem Netzwerk von Führungskräften bei, um sich auszutauschen und zu handeln.",
        link: { text: "Folgen Sie uns auf LinkedIn", url: "https://www.linkedin.com/pulse/rerum-noviarum-anthropology-social-doctrine-ai-era-leo-de-rocquigny-ky25e/?trackingId=dDCyBAGmSOG1VtjmwpSUDw%3D%3D" },
      },
    ],
    partners: {
      title: "Unsere Partner und Gründer",
    },
    form: {
      title: "Schließen Sie sich der Bewegung an, tragen Sie zu unserem Manifest bei",
    },
    footer: {
      mission: {
        title: "Unsere Mission",
        text: "Führungskräfte inspirieren und ausstatten, um eine Zukunft zu bauen, in der KI der Menschenwürde, dem Gemeinwohl und dem Ruhm Gottes dient.",
      },
      contact: {
        title: "In Kontakt bleiben",
        text: "Folgen Sie unserer Initiative in den sozialen Medien und <a href=\"#contribution-form\" class=\"text-gray-300 hover:text-white underline\">abonnieren Sie unseren Newsletter</a>, um nichts zu verpassen.",
      },
    },
  },
};