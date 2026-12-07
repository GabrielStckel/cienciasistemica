/** IDs de rastreio. Vazio = a ferramenta não carrega. Trocar só aqui. */
export const TRACKING = {
  ga4Id: "G-HGCP50WXW7",               // ex.: "G-ABC123XYZ"
  googleAdsId: "AW-18621106625",         // ex.: "AW-123456789"
  googleAdsApplyLabel: "ZvPECKaurMcdEMGTnq9F", // rótulo da conversão "clique em aplicar" do Google Ads
  metaPixelId: "489930819102829",         // ex.: "123456789012345"
};

/** Formulários de aplicação em versão longa, para pré-preencher o campo de origem.
 *  originEntry = número do campo "Origem" do Google Forms (ex.: "1234567890"). Vazio = usa o link curto de APPLY_URL. */
export const APPLY_FORM_PREFILL = {
  hibrida: {
    base: "https://docs.google.com/forms/d/e/1FAIpQLSfOYeqwyNFcN4HQN3FyrRbbwc0AyNVvgmMkSSmbLwcmBRI8OA/viewform",
    originEntry: "1884781878",
  },
  presencial: {
    base: "https://docs.google.com/forms/d/e/1FAIpQLSd15eONddodWERRIyPXMQHEvh1NAt7HyEsTmJjCvQAkKUoGTA/viewform",
    originEntry: "",
  },
} as const;
