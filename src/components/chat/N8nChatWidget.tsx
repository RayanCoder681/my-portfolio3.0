import { useEffect, useRef } from 'react';
import '@n8n/chat/style.css';

export default function N8nChatWidget() {
  // Évite un double montage en dev (React 18 Strict Mode exécute les effects 2x)
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      console.warn('VITE_N8N_WEBHOOK_URL manquant');
      return;
    }

    // Import dynamique : évite tout souci si le module touche au DOM à l'import
    import('@n8n/chat').then(({ createChat }) => {
      createChat({
        webhookUrl,
        mode: 'window',
        showWelcomeScreen: false,
        defaultLanguage: 'en',
        initialMessages: [
          'Salut 👋',
          "Je suis l'assistant IA du portfolio de Rayan. Pose-moi une question sur son parcours, ses projets ou ses compétences !",
        ],
        i18n: {
          en: {
            title: 'Assistant de Rayan 🤖',
            subtitle: 'Posez vos questions sur mon parcours et mes projets.',
            footer: '',
            getStarted: 'Nouvelle conversation',
            inputPlaceholder: 'Écrivez votre message...',
          },
        },
      });
    });
  }, []);

  return <div id="n8n-chat" />; // target par défaut du widget
}