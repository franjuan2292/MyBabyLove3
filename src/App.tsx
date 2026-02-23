/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Heart, Baby, RefreshCw, AlertCircle, Camera, Sparkles, Zap, Download, Share2, Facebook, Twitter, Instagram, MessageCircle, Languages, ChevronDown, User, Users } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TRANSLATIONS = {
  en: {
    tagline: "From Couple to Family in Seconds",
    heroTitle: "MyBabyLove",
    heroSubtitle: "Ever wondered what your future child would look like? Upload a photo of you and your partner, and our advanced AI will transform that exact same photo into a photorealistic family portrait, seamlessly adding your future baby.",
    step1Title: "1. Upload Your Couple's Photo",
    changePhoto: "Use a different photo",
    dropzoneTitle: "Drop your favorite photo together here",
    dropzoneSubtitle: "Choose a clear photo of you and your partner to see your future baby",
    generateBtn: "Meet Our Future Baby ❤️",
    generatingBtn: "Creating your family...",
    adNotice: "A brief ad helps us keep this magic free for everyone",
    step2Title: "2. Your Future Family Portrait",
    loadingTitle: "Imagining your legacy...",
    loadingStep1: "Analyzing your unique connection...",
    loadingStep2: "Blending your most beautiful features...",
    loadingStep3: "Preparing to meet the face of your future...",
    placeholderText: "Your future baby's face is waiting to be revealed...",
    saveMemory: "Save This Memory",
    shareText: "Look at our future family! Create yours at MyBabyLove.app ❤️",
    artisticNotice: "* Artistic family portrait created with love by MyBabyLove AI.",
    statSecure: "Secure",
    statQuality: "HD Quality",
    statLove: "Pure Love",
    feature1Title: "Instant Family Magic",
    feature1Desc: "See yourselves as a family instantly. Our AI takes your couple's photo and adds your future child into the scene, keeping the original moment alive.",
    feature2Title: "Genetic Essence",
    feature2Desc: "Our advanced AI analyzes both partners' features to create a baby that truly looks like a blend of both of you.",
    feature3Title: "Share the Joy",
    feature3Desc: "Download and share this heartwarming glimpse into your future with friends, family, and each other.",
    whyTitle: "Why couples love MyBabyLove",
    why1Title: "Hyper-Realistic AI",
    why1Desc: "Our proprietary AI doesn't just add a child; it blends your unique genetic traits to create a photorealistic glimpse into your future family.",
    why2Title: "Emotional Connection",
    why2Desc: "More than just an app, we provide a moment of shared wonder and joy for couples dreaming of their journey together.",
    footerPrivacy: "Privacy",
    footerTerms: "Terms",
    footerContact: "Contact",
    footerRights: "All rights reserved.",
    footerTagline: "Designed with love to celebrate the beauty of family.",
    adTitle: "A Small Act of Love",
    adDesc: "To keep MyBabyLove free for every family, please enjoy this brief moment from our partners. Your family portrait is almost ready!",
    adCountdown: "Your family will be ready in {s}s...",
    adFinishBtn: "View My Family Portrait",
    adLabel: "Advertisement",
    adPromo: "Love in Every Detail",
    errorImage: "Could not generate the image. Please try again with a clearer photo of the couple.",
    errorGeneric: "Something went wrong while creating your future.",
    instaAlert: "To share on Instagram, download the image and upload it to your Stories or Feed.",
    browserShareError: "Your browser does not support file sharing. Please download the image and share it manually.",
    watermarkText: "Discover what your children will look like at: MyBabyLove.app",
    numChildrenLabel: "Children",
    genderLabel: "Gender",
    genderRandom: "Random",
    genderBoy: "Boy",
    genderGirl: "Girl",
    optionsTitle: "Family Options",
    regenerateBtn: "Explore Another Future ✨",
    shareImageNotice: "To share the image on WhatsApp, use the system share menu or download it first.",
  },
  es: {
    tagline: "De Pareja a Familia en Segundos",
    heroTitle: "MyBabyLove",
    heroSubtitle: "¿Alguna vez te has preguntado cómo sería su futuro hijo? Sube una foto tuya y de tu pareja, y nuestra IA avanzada transformará esa misma foto en un retrato familiar fotorrealista, integrando perfectamente a su futuro bebé.",
    step1Title: "1. Sube su Foto de Pareja",
    changePhoto: "Usar una foto diferente",
    dropzoneTitle: "Suelta aquí su foto favorita juntos",
    dropzoneSubtitle: "Elige una foto clara de ti y tu pareja para conocer a su futuro bebé",
    generateBtn: "Conocer a Nuestro Futuro Bebé ❤️",
    generatingBtn: "Creando su familia...",
    adNotice: "Un breve anuncio nos ayuda a mantener esta magia gratis para todos",
    step2Title: "2. Su Retrato Familiar del Futuro",
    loadingTitle: "Imaginando su legado...",
    loadingStep1: "Analizando su conexión única...",
    loadingStep2: "Mezclando sus rasgos más hermosos...",
    loadingStep3: "Preparándonos para conocer el rostro de su futuro...",
    placeholderText: "El rostro de su futuro bebé está esperando ser revelado...",
    saveMemory: "Guardar este Recuerdo",
    shareText: "¡Mira cómo se vería nuestro futuro hijo! Crea el tuyo en MyBabyLove.app ❤️",
    artisticNotice: "* Retrato familiar artístico creado con amor por la IA de MyBabyLove.",
    statSecure: "Seguro",
    statQuality: "Calidad HD",
    statLove: "Amor Puro",
    feature1Title: "Magia Familiar Instantánea",
    feature1Desc: "Véanse como una familia al instante. Nuestra IA toma su foto de pareja y añade a su futuro hijo en la escena, manteniendo vivo el momento original.",
    feature2Title: "Esencia Genética",
    feature2Desc: "Nuestra IA avanzada analiza los rasgos de ambos para crear un bebé que realmente parece una mezcla de los dos.",
    feature3Title: "Comparte la Alegría",
    feature3Desc: "Descarga y comparte este conmovedor vistazo a su futuro con amigos, familiares y entre ustedes.",
    whyTitle: "Por qué las parejas aman MyBabyLove",
    why1Title: "IA Hiperrealista",
    why1Desc: "Nuestra IA patentada no solo añade un niño; mezcla sus rasgos genéticos únicos para crear un vistazo fotorrealista de su futura familia.",
    why2Title: "Conexión Emocional",
    why2Desc: "Más que una aplicación, brindamos un momento de asombro y alegría compartida para parejas que sueñan con su viaje juntos.",
    footerPrivacy: "Privacidad",
    footerTerms: "Términos",
    footerContact: "Contacto",
    footerRights: "Todos los derechos reservados.",
    footerTagline: "Diseñado con amor para celebrar la belleza de la familia.",
    adTitle: "Un Pequeño Acto de Amor",
    adDesc: "Para mantener MyBabyLove gratis para todas las familias, por favor disfruta de este breve momento de nuestros patrocinadores. ¡Su retrato familiar está casi listo!",
    adCountdown: "Su familia estará lista en {s}s...",
    adFinishBtn: "Ver Mi Retrato Familiar",
    adLabel: "Publicidad",
    adPromo: "Amor en cada detalle",
    errorImage: "No se pudo generar la imagen. Por favor, inténtalo de nuevo con una foto más clara de la pareja.",
    errorGeneric: "Algo salió mal mientras creábamos su futuro.",
    instaAlert: "Para compartir en Instagram, descarga la imagen y súbela a tus Stories o Feed.",
    browserShareError: "Tu navegador no admite el intercambio de archivos. Descarga la imagen y compártela manualmente.",
    watermarkText: "Descubrí cómo serán tus hijos en: MyBabyLove.app",
    numChildrenLabel: "Hijos",
    genderLabel: "Género",
    genderRandom: "Aleatorio",
    genderBoy: "Niño",
    genderGirl: "Niña",
    optionsTitle: "Opciones de Familia",
    regenerateBtn: "Explorar Otro Futuro ✨",
    shareImageNotice: "Para compartir la imagen en WhatsApp, usa el menú de compartir del sistema o descárgala primero.",
  }
};

const getGenPrompt = (numChildren: number, gender: string, variation: number) => {
  let selectedGender = gender;
  if (gender === 'random') {
    // Toggle gender based on variation count
    selectedGender = variation % 2 === 0 ? 'boy' : 'girl';
  }
  const genderText = selectedGender === 'boy' ? 'male' : 'female';
  const childrenText = numChildren === 1 ? 'a child' : `${numChildren} children`;
  
  const traitVariations = [
    "Emphasize the inheritance of the parent's unique eye shape and cheekbone structure.",
    "Focus on capturing the parent's characteristic smile and hair texture in the child.",
    "The child should be a perfect genetic mirror, reflecting the most distinct facial features of the parent(s).",
    "Ensure the child's facial proportions are naturally derived from the parent(s) in the photo.",
    "The child's features should be a harmonious blend, highlighting the parent's most expressive traits.",
    "Focus on a hyper-realistic representation of the parent's genetic legacy in the child's face."
  ];

  const variationText = traitVariations[variation % traitVariations.length];
  
  return `Edit the provided photo by adding ${childrenText} who look like the future offspring of the person or people in the image. 
The ${numChildren === 1 ? 'child' : 'children'} should be positioned naturally with the person/couple (e.g., being held, standing nearby, or sitting in front of them) to create a cohesive family portrait. 
CRITICAL: The ${numChildren === 1 ? 'child' : 'children'} MUST inherit strong, recognizable facial features from the person or people in the original photo. Analyze their eye shape, nose structure, face shape, skin tone, and hair texture carefully.
If there is only one person in the photo, the ${numChildren === 1 ? 'child' : 'children'} should look like their biological offspring. If there are two people, the ${numChildren === 1 ? 'child' : 'children'} should look like a blend of both.
Gender: ${genderText}.
Age: around 5 years old. 
${variationText}
IMPORTANT: The background, environment, lighting, and the original people in the photo MUST remain EXACTLY the same. Do NOT change the setting. Only integrate the ${numChildren === 1 ? 'child' : 'children'} seamlessly into the existing scene.
Expression: happy, warm, natural smiles for everyone.
Style: ultra-realistic photography, high resolution, professional family portrait, sharp focus.`;
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'es'>(() => {
    // Detect language from URL parameter on initial load
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'es' || urlLang === 'en') return urlLang;
    
    // Fallback to browser language
    const browserLang = typeof navigator !== 'undefined' ? navigator.language.split('-')[0] : 'en';
    return browserLang === 'es' ? 'es' : 'en';
  });

  const [image, setImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAd, setShowAd] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [numChildren, setNumChildren] = useState(1);
  const [childGender, setChildGender] = useState('random');
  const [showOptions, setShowOptions] = useState(false);
  const [variationCount, setVariationCount] = useState(0);

  const t = TRANSLATIONS[lang];

  // Update URL when language changes
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang]);

  // Update document head (replaces react-helmet-async)
  useEffect(() => {
    const title = lang === 'en'
      ? 'MyBabyLove - Reveal Your Future Child & Celebrate Family Love'
      : 'MyBabyLove - Revela tu Futuro Hijo y Celebra el Amor Familiar';
    document.title = title;
    document.documentElement.lang = lang;

    const setMeta = (attr: string, key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', value);
    };
    const setLink = (rel: string, hreflang: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
      if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); el.setAttribute('hreflang', hreflang); document.head.appendChild(el); }
      el.setAttribute('href', href);
    };

    const origin = window.location.origin;
    setMeta('name', 'description', t.heroSubtitle);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', origin);
    setMeta('property', 'og:title', lang === 'en' ? 'MyBabyLove - Reveal Your Future Child' : 'MyBabyLove - Revela tu Futuro Hijo');
    setMeta('property', 'og:description', t.heroSubtitle);
    setMeta('property', 'og:image', `${origin}/og-image.png`);
    setMeta('property', 'twitter:card', 'summary_large_image');
    setMeta('property', 'twitter:url', origin);
    setMeta('property', 'twitter:title', lang === 'en' ? 'MyBabyLove - Reveal Your Future Child' : 'MyBabyLove - Revela tu Futuro Hijo');
    setMeta('property', 'twitter:description', t.heroSubtitle);
    setMeta('property', 'twitter:image', `${origin}/og-image.png`);
    setLink('alternate', 'en', `${origin}/?lang=en`);
    setLink('alternate', 'es', `${origin}/?lang=es`);
    setLink('alternate', 'x-default', `${origin}/`);
  }, [lang, t.heroSubtitle]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  } as any);

  const startGenerationFlow = () => {
    if (!image) return;
    setShowAd(true);
    setAdCountdown(5);
    
    const timer = setInterval(() => {
      setAdCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAdFinished = () => {
    setShowAd(false);
    if (generatedImage) {
      setVariationCount(prev => prev + 1);
    }
    generateChild();
  };

  const generateChild = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      if (!image) return;

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const base64Data = image.split(',')[1];
      const mimeType = image.split(',')[0].split(':')[1].split(';')[0];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: getGenPrompt(numChildren, childGender, variationCount),
            },
          ],
        },
      });

      let rawImageData = null;
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            rawImageData = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
        if (rawImageData) break;
      }

      if (!rawImageData) {
        throw new Error(t.errorImage);
      }

      // Apply Watermark
      const watermarked = await applyWatermark(rawImageData);
      setGeneratedImage(watermarked);

    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || t.errorGeneric);
    } finally {
      setIsGenerating(false);
    }
  };

  const applyWatermark = (dataUrl: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const bannerHeight = Math.max(40, canvas.height * 0.08);
        const fontSize = Math.max(14, bannerHeight * 0.4);
        
        // Draw solid banner
        ctx.fillStyle = 'rgba(244, 63, 94, 0.9)'; // Rose 500 with high opacity
        ctx.fillRect(0, canvas.height - bannerHeight, canvas.width, bannerHeight);

        // Draw text in banner
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${fontSize}px Outfit, sans-serif`;
        
        ctx.fillText(t.watermarkText, canvas.width / 2, canvas.height - bannerHeight / 2);

        resolve(canvas.toDataURL('image/png'));
      };
      img.src = dataUrl;
    });
  };

  const handleShare = async (platform?: string) => {
    if (!generatedImage) return;

    const shareText = t.shareText;
    const shareUrl = 'https://mybabylove.app';

    // Try to share the actual file if possible (works best on mobile)
    const canShareFile = navigator.share && navigator.canShare;
    let fileToShare: File | null = null;

    try {
      const arr = generatedImage.split(',');
      const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      const blob = new Blob([u8arr], { type: mime });
      fileToShare = new File([blob], 'my-baby-love.png', { type: mime });
    } catch (err) {
      console.error('Error preparing file for share:', err);
    }

    if (platform === 'whatsapp') {
      if (fileToShare && canShareFile && navigator.canShare({ files: [fileToShare] })) {
        try {
          await navigator.share({
            files: [fileToShare],
            title: 'MyBabyLove',
            text: shareText,
          });
          return;
        } catch (err: any) {
          if (err.name !== 'AbortError') {
            console.error('WhatsApp share failed:', err);
          } else {
            return; // User cancelled
          }
        }
      }
      // Fallback for WhatsApp (Text only) - Explain to user
      alert(t.shareImageNotice);
      const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
      window.open(url, '_blank');
      return;
    }

    if (platform) {
      let url = '';
      switch (platform) {
        case 'twitter':
          url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
          break;
        case 'facebook':
          url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
          break;
        case 'instagram':
          alert(t.instaAlert);
          return;
      }
      if (url) window.open(url, '_blank');
      return;
    }

    // Generic share button (Share2 icon)
    if (navigator.share) {
      try {
        if (fileToShare && canShareFile && navigator.canShare({ files: [fileToShare] })) {
          await navigator.share({
            title: 'MyBabyLove',
            text: shareText,
            url: shareUrl,
            files: [fileToShare],
          });
        } else {
          await navigator.share({
            title: 'MyBabyLove',
            text: shareText,
            url: shareUrl,
          });
        }
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      alert(t.browserShareError);
    }
  };

  const reset = () => {
    setImage(null);
    setGeneratedImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#fffafb] text-slate-800 font-sans selection:bg-pink-200 overflow-x-hidden">


      {/* Ad Modal Overlay */}
      <AnimatePresence>
        {showAd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white border border-pink-100 rounded-[40px] p-8 max-w-md w-full shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-pink-50">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="h-full bg-pink-400"
                />
              </div>

              <div className="mb-6 inline-flex p-4 rounded-2xl bg-pink-50 text-pink-500">
                <Heart className="w-8 h-8 animate-pulse fill-pink-500" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-2 text-slate-800">{t.adTitle}</h3>
              <p className="text-slate-500 mb-8">{t.adDesc}</p>
              
              <div className="aspect-video bg-pink-50 rounded-2xl mb-8 flex items-center justify-center border border-pink-100 relative group cursor-pointer overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/family/800/450" 
                  alt="Ad content" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-t from-pink-500/20 to-transparent">
                  <p className="text-white font-bold text-lg mb-1 drop-shadow-md">{t.adPromo}</p>
                  <p className="text-white/80 text-xs uppercase tracking-widest font-bold">{t.adLabel}</p>
                </div>
              </div>

              {adCountdown > 0 ? (
                <div className="py-4 px-8 rounded-2xl bg-pink-50 text-pink-600 font-bold">
                  {t.adCountdown.replace('{s}', adCountdown.toString())}
                </div>
              ) : (
                <button
                  onClick={handleAdFinished}
                  className="w-full py-4 rounded-2xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition-all shadow-lg shadow-pink-200"
                >
                  {t.adFinishBtn}
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-pink-200/30 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-rose-200/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[30%] bg-orange-100/30 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative pt-10 pb-12 px-6 text-center max-w-5xl mx-auto">
        <div className="flex justify-center mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 shadow-sm backdrop-blur-md"
          >
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
            <span className="text-xs font-semibold tracking-wider uppercase text-pink-600">{t.tagline}</span>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 shadow-sm backdrop-blur-md hover:bg-pink-50 transition-colors text-pink-600"
          >
            <Languages className="w-4 h-4" />
            <span className="text-xs font-bold uppercase">{lang === 'en' ? 'Español' : 'English'}</span>
          </motion.button>
        </div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 text-slate-800"
        >
          MyBaby<span className="text-pink-500 italic">Love</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed"
        >
          {t.heroSubtitle}
        </motion.p>
      </header>

      <main className="relative max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Column: Input */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="flex-1 bg-white rounded-[40px] p-10 border border-pink-50 shadow-xl shadow-pink-100/20 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-display font-bold flex items-center gap-3 text-slate-800">
                  <div className="p-2 rounded-lg bg-pink-50 text-pink-500">
                    <Camera className="w-6 h-6" />
                  </div>
                  {t.step1Title}
                </h2>
                {image && (
                  <button onClick={reset} className="text-slate-400 hover:text-pink-500 transition-colors flex items-center gap-2 text-sm font-medium">
                    <RefreshCw className="w-4 h-4" /> {t.changePhoto}
                  </button>
                )}
              </div>
              
              <div className="flex-1 flex flex-col">
                {!image ? (
                  <div
                    {...getRootProps()}
                    className={cn(
                      "flex-1 border-2 border-dashed rounded-3xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center group",
                      isDragActive 
                        ? "border-pink-400 bg-pink-50" 
                        : "border-pink-100 hover:border-pink-300 hover:bg-pink-50/30"
                    )}
                  >
                    <input {...getInputProps()} />
                    <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Upload className="w-10 h-10 text-pink-400" />
                    </div>
                    <p className="text-xl font-medium mb-2 text-slate-700">{t.dropzoneTitle}</p>
                    <p className="text-slate-400 text-center max-w-xs">{t.dropzoneSubtitle}</p>
                  </div>
                ) : (
                  <div className="relative rounded-3xl overflow-hidden shadow-lg border border-pink-50 group aspect-[4/3]">
                    <img src={image} alt="Couple" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                )}
              </div>

              <div className="mt-10 space-y-4">
                <button
                  disabled={!image || isGenerating}
                  onClick={startGenerationFlow}
                  className={cn(
                    "w-full py-6 rounded-2xl text-xl font-bold transition-all flex items-center justify-center gap-3 relative overflow-hidden group shadow-lg",
                    !image || isGenerating
                      ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                      : "bg-pink-500 text-white hover:bg-pink-600 shadow-pink-200"
                  )}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-6 h-6 animate-spin" />
                      <span>{t.generatingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-6 h-6 fill-white" />
                      <span>{t.generateBtn}</span>
                    </>
                  )}
                  {!isGenerating && image && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  )}
                </button>
                <p className="text-center text-slate-400 text-xs mt-2 uppercase tracking-widest font-medium">{t.adNotice}</p>

                {/* Family Options Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowOptions(!showOptions)}
                    className="w-full py-4 px-6 rounded-2xl bg-white border border-pink-100 text-slate-700 font-bold flex items-center justify-between hover:bg-pink-50 transition-all shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-pink-400" />
                      <span>{t.optionsTitle}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-pink-500 bg-pink-50 px-2 py-1 rounded-full">
                        {numChildren} {numChildren === 1 ? (lang === 'en' ? 'Child' : 'Hijo') : (lang === 'en' ? 'Children' : 'Hijos')} • {childGender === 'random' ? t.genderRandom : (childGender === 'boy' ? t.genderBoy : t.genderGirl)}
                      </span>
                      <ChevronDown className={cn("w-5 h-5 transition-transform", showOptions && "rotate-180")} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {showOptions && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 p-6 bg-white border border-pink-100 rounded-3xl shadow-xl z-10 space-y-6"
                      >
                        <div className="space-y-3">
                          <label className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                            <Users className="w-4 h-4" /> {t.numChildrenLabel}
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3].map((num) => (
                              <button
                                key={num}
                                onClick={() => setNumChildren(num)}
                                className={cn(
                                  "py-3 rounded-xl font-bold transition-all",
                                  numChildren === num 
                                    ? "bg-pink-500 text-white shadow-md shadow-pink-100" 
                                    : "bg-slate-50 text-slate-500 hover:bg-pink-50"
                                )}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                            <User className="w-4 h-4" /> {t.genderLabel}
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {['random', 'boy', 'girl'].map((gender) => (
                              <button
                                key={gender}
                                onClick={() => setChildGender(gender)}
                                className={cn(
                                  "py-3 rounded-xl font-bold transition-all text-sm",
                                  childGender === gender 
                                    ? "bg-pink-500 text-white shadow-md shadow-pink-100" 
                                    : "bg-slate-50 text-slate-500 hover:bg-pink-50"
                                )}
                              >
                                {gender === 'random' ? t.genderRandom : (gender === 'boy' ? t.genderBoy : t.genderGirl)}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-500 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  {error}
                </motion.div>
              )}
            </div>
          </motion.section>

          {/* Right Column: Result */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col"
          >
            <div className="flex-1 bg-white rounded-[40px] p-10 border border-pink-50 shadow-xl shadow-pink-100/20 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Heart className="w-32 h-32 fill-pink-500" />
              </div>

              <h2 className="text-2xl font-display font-bold flex items-center gap-3 mb-8 text-slate-800">
                <div className="p-2 rounded-lg bg-pink-50 text-pink-500">
                  <Baby className="w-6 h-6" />
                </div>
                {t.step2Title}
              </h2>

              <div className="flex-1 flex items-center justify-center relative bg-pink-50/30 rounded-3xl overflow-hidden border border-pink-50 min-h-[400px]">
                <AnimatePresence mode="wait">
                  {isGenerating ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center p-12"
                    >
                      <div className="relative w-32 h-32 mx-auto mb-8">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 border-4 border-t-pink-400 border-r-transparent border-b-rose-300 border-l-transparent rounded-full"
                        />
                        <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center shadow-inner">
                          <Heart className="w-10 h-10 text-pink-400 animate-pulse fill-pink-400" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-display font-bold mb-3 text-slate-800">{t.loadingTitle}</h3>
                      <div className="flex flex-col gap-2 text-slate-400 text-sm font-medium">
                        <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>{t.loadingStep1}</motion.p>
                        <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}>{t.loadingStep2}</motion.p>
                        <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>{t.loadingStep3}</motion.p>
                      </div>
                    </motion.div>
                  ) : generatedImage ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full h-full relative group"
                    >
                      <img
                        src={generatedImage}
                        alt="MyBabyLove Family"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center p-12"
                    >
                      <div className="w-24 h-24 rounded-full bg-pink-50 flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-12 h-12 text-pink-200 fill-pink-100" />
                      </div>
                      <p className="text-xl text-pink-300 font-medium italic">{t.placeholderText}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {generatedImage && !isGenerating && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = generatedImage;
                        link.download = 'my-baby-love.png';
                        link.click();
                      }}
                      className="w-full bg-white text-pink-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-pink-50 transition-all shadow-md border border-pink-100"
                    >
                      <Download className="w-5 h-5" /> {t.saveMemory}
                    </button>

                    <button
                      onClick={startGenerationFlow}
                      className="w-full bg-pink-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-pink-600 transition-all shadow-lg shadow-pink-200 border border-pink-400/20"
                    >
                      <Sparkles className="w-5 h-5" /> {t.regenerateBtn}
                    </button>
                  </div>

                  <div className="space-y-3">
                    <p className="text-center text-slate-400 text-xs uppercase tracking-widest font-bold">{lang === 'en' ? 'Share the Love' : 'Comparte el Amor'}</p>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button 
                        onClick={() => handleShare('whatsapp')}
                        className="p-4 bg-[#25D366] text-white rounded-2xl hover:opacity-90 transition-all shadow-md flex items-center gap-2 min-w-[120px] justify-center"
                        title="WhatsApp"
                      >
                        <MessageCircle className="w-6 h-6" />
                        <span className="font-bold text-sm">WhatsApp</span>
                      </button>
                      
                      <button 
                        onClick={() => handleShare('instagram')}
                        className="p-4 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-2xl hover:opacity-90 transition-all shadow-md flex items-center gap-2 min-w-[120px] justify-center"
                        title="Instagram"
                      >
                        <Instagram className="w-6 h-6" />
                        <span className="font-bold text-sm">Instagram</span>
                      </button>

                      <button 
                        onClick={() => handleShare()}
                        className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all shadow-sm flex items-center gap-2 min-w-[60px] justify-center"
                        title="More"
                      >
                        <Share2 className="w-6 h-6" />
                      </button>
                    </div>
                  </div>

                  <div className="text-center pt-4 border-t border-pink-50">
                    <p className="text-slate-400 italic text-sm mb-6">
                      {t.artisticNotice}
                    </p>
                    <div className="flex justify-center gap-8">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-pink-500">100%</div>
                        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{t.statSecure}</div>
                      </div>
                      <div className="w-px h-10 bg-pink-100" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-pink-500">HD</div>
                        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{t.statQuality}</div>
                      </div>
                      <div className="w-px h-10 bg-pink-100" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-pink-500">❤️</div>
                        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{t.statLove}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>
        </div>

        {/* Features Section */}
        <section className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />,
              title: t.feature1Title,
              desc: t.feature1Desc
            },
            {
              icon: <Baby className="w-6 h-6 text-pink-400" />,
              title: t.feature2Title,
              desc: t.feature2Desc
            },
            {
              icon: <Sparkles className="w-6 h-6 text-pink-300" />,
              title: t.feature3Title,
              desc: t.feature3Desc
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-pink-50 p-8 rounded-[32px] hover:shadow-lg hover:shadow-pink-100/30 transition-all"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-slate-800">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </section>
        
        {/* Why Choose Us Section */}
        <section className="mt-32 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold mb-16 text-slate-800">{t.whyTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500 mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.why1Title}</h3>
              <p className="text-slate-500 leading-relaxed">{t.why1Desc}</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500 mb-6">
                <Heart className="w-8 h-8 fill-pink-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.why2Title}</h3>
              <p className="text-slate-500 leading-relaxed">{t.why2Desc}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative py-20 border-t border-pink-50 text-center text-slate-400 text-sm bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center gap-6 mb-8 font-medium">
            <a href="#" className="hover:text-pink-500 transition-colors">{t.footerPrivacy}</a>
            <a href="#" className="hover:text-pink-500 transition-colors">{t.footerTerms}</a>
            <a href="#" className="hover:text-pink-500 transition-colors">{t.footerContact}</a>
          </div>
          <p>© {new Date().getFullYear()} MyBabyLove.app. {t.footerRights}</p>
          <p className="mt-2 text-pink-300 italic">{t.footerTagline}</p>
        </div>
      </footer>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
