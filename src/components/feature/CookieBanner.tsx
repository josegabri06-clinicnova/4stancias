import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  preferences: boolean;
  timestamp: number;
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    preferences: false,
    timestamp: Date.now()
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem('cookie_consent', JSON.stringify(prefs));
    setIsVisible(false);
  };

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      preferences: true,
      timestamp: Date.now()
    };
    savePreferences(allAccepted);
  };

  const handleRejectNonEssential = () => {
    const essentialOnly: CookiePreferences = {
      necessary: true,
      analytics: false,
      preferences: false,
      timestamp: Date.now()
    };
    savePreferences(essentialOnly);
  };

  const handleSaveCustom = () => {
    savePreferences({
      ...preferences,
      necessary: true,
      timestamp: Date.now()
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-6xl mx-4 mb-6 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Banner Principal */}
        <div className="p-6 md:p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0 w-12 h-12 bg-[#D4735E]/10 rounded-full flex items-center justify-center">
              <i className="ri-cookie-line text-2xl text-[#D4735E]"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-[#2C2C2C] mb-2">
                Utilizamos cookies
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Utilizamos cookies propias y de terceros para mejorar tu experiencia de navegación, 
                analizar el tráfico del sitio y personalizar el contenido. Puedes aceptar todas las 
                cookies, rechazar las no esenciales o personalizar tus preferencias.{' '}
                <Link 
                  to="/politica-de-cookies" 
                  className="text-[#D4735E] hover:underline font-medium whitespace-nowrap"
                >
                  Más información
                </Link>
              </p>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAcceptAll}
              className="px-6 py-3 bg-[#D4735E] text-white rounded-lg font-medium hover:bg-[#c26550] transition-colors whitespace-nowrap cursor-pointer"
            >
              Aceptar todas
            </button>
            <button
              onClick={handleRejectNonEssential}
              className="px-6 py-3 bg-gray-100 text-[#2C2C2C] rounded-lg font-medium hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer"
            >
              Rechazar no esenciales
            </button>
            <button
              onClick={() => setShowCustomize(!showCustomize)}
              className="px-6 py-3 border-2 border-[#D4735E] text-[#D4735E] rounded-lg font-medium hover:bg-[#D4735E]/5 transition-colors whitespace-nowrap cursor-pointer"
            >
              {showCustomize ? 'Ocultar opciones' : 'Personalizar'}
            </button>
          </div>
        </div>

        {/* Panel de Personalización */}
        {showCustomize && (
          <div className="border-t border-gray-200 bg-gray-50 p-6 md:p-8">
            <h4 className="text-lg font-semibold text-[#2C2C2C] mb-4">
              Personaliza tus preferencias de cookies
            </h4>
            
            <div className="space-y-4">
              {/* Cookies Técnicas */}
              <div className="flex items-start justify-between p-4 bg-white rounded-lg">
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-semibold text-[#2C2C2C]">Cookies técnicas</h5>
                    <span className="px-2 py-0.5 bg-gray-200 text-xs text-gray-600 rounded-full whitespace-nowrap">
                      Siempre activas
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Necesarias para el funcionamiento básico del sitio web. No se pueden desactivar.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-12 h-6 bg-[#D4735E] rounded-full relative cursor-not-allowed opacity-50">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Cookies Analíticas */}
              <div className="flex items-start justify-between p-4 bg-white rounded-lg">
                <div className="flex-1 pr-4">
                  <h5 className="font-semibold text-[#2C2C2C] mb-1">Cookies analíticas</h5>
                  <p className="text-sm text-gray-600">
                    Nos ayudan a entender cómo los visitantes interactúan con el sitio web mediante 
                    la recopilación de información de forma anónima.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button
                    onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                    className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
                      preferences.analytics ? 'bg-[#D4735E]' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.analytics ? 'right-1' : 'left-1'
                    }`}></div>
                  </button>
                </div>
              </div>

              {/* Cookies de Preferencias */}
              <div className="flex items-start justify-between p-4 bg-white rounded-lg">
                <div className="flex-1 pr-4">
                  <h5 className="font-semibold text-[#2C2C2C] mb-1">Cookies de preferencias</h5>
                  <p className="text-sm text-gray-600">
                    Permiten recordar tus preferencias y personalizar tu experiencia en el sitio web.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button
                    onClick={() => setPreferences(prev => ({ ...prev, preferences: !prev.preferences }))}
                    className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${
                      preferences.preferences ? 'bg-[#D4735E]' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.preferences ? 'right-1' : 'left-1'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Botón Guardar Personalización */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleSaveCustom}
                className="px-8 py-3 bg-[#D4735E] text-white rounded-lg font-medium hover:bg-[#c26550] transition-colors whitespace-nowrap cursor-pointer"
              >
                Guardar preferencias
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}