window.SITE = {
  nome: "Lidiane Design",

  whatsapp: {
    // Link de mensagem do WhatsApp Business (a mensagem inicial é configurada no app).
    link: "https://api.whatsapp.com/message/O57BLUX7GCDKB1",
    numero: "", // opcional: só dígitos, ex.: 5511999998888 (usado se não houver link)
    mensagem: "Olá, Lidiane! Quero um orçamento de design de posts.",
  },

  contato: {
    email: "olidi4305@gmail.com",
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo pedido de orçamento pelo site Lidiane Design",
  },

  frames: {
    total: 160, // valor impresso pelo fatiar_frames.sh
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
