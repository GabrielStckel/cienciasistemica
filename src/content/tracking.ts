/** IDs de rastreio. Vazio = a ferramenta não carrega. Trocar só aqui. */
export const TRACKING = {
  ga4Id: "",               // ex.: "G-ABC123XYZ"
  googleAdsId: "",         // ex.: "AW-123456789"
  googleAdsApplyLabel: "", // rótulo da conversão "clique em aplicar" do Google Ads
  metaPixelId: "",         // ex.: "123456789012345"
};

/** Formulários de aplicação em versão longa, para pré-preencher o campo de origem.
 *  originEntry = número do campo "Origem" do Google Forms (ex.: "1234567890"). Vazio = usa o link curto de APPLY_URL. */
export const APPLY_FORM_PREFILL = {
  hibrida: {
    base: "https://docs.google.com/forms/d/e/1FAIpQLSfOYeqwyNFcN4HQN3FyrRbbwc0AyNVvgmMkSSmbLwcmBRI8OA/viewform",
    originEntry: "",
  },
  presencial: {
    base: "https://docs.google.com/forms/d/e/1FAIpQLSd15eONddodWERRIyPXMQHEvh1NAt7HyEsTmJjCvQAkKUoGTA/viewform",
    originEntry: "",
  },
} as const;
