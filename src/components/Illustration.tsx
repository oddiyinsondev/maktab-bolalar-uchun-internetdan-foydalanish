import React from 'react';
import { IllustrationId } from '../types';
import { RobotAvatar } from './AssistantTeacher';

interface IllustrationProps {
  id: IllustrationId;
  className?: string;
}

export const Illustration: React.FC<IllustrationProps> = ({ id, className = 'w-28 h-28' }) => {
  if (id === 'robot-hero') {
    return <RobotAvatar mood="happy" size="lg" />;
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full drop-shadow-[0_8px_12px_rgba(40,120,232,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="illBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#66B2FF" />
            <stop offset="100%" stopColor="#2878E8" />
          </linearGradient>
          <linearGradient id="illPurple" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A992FF" />
            <stop offset="100%" stopColor="#7C5CE7" />
          </linearGradient>
          <linearGradient id="illGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE18C" />
            <stop offset="100%" stopColor="#FFC857" />
          </linearGradient>
          <linearGradient id="illGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6CE0AA" />
            <stop offset="100%" stopColor="#42B883" />
          </linearGradient>
          <linearGradient id="illOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFB073" />
            <stop offset="100%" stopColor="#FF7A2F" />
          </linearGradient>
          <linearGradient id="illPink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8FA8" />
            <stop offset="100%" stopColor="#E85D75" />
          </linearGradient>
        </defs>

        {renderIllustrationContent(id)}
      </svg>
    </div>
  );
};

function renderIllustrationContent(id: IllustrationId) {
  switch (id) {
    case 'internet-network':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#E8F2FF" />
          <circle cx="70" cy="70" r="34" fill="url(#illBlue)" />
          <ellipse cx="70" cy="70" rx="16" ry="34" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85" />
          <line x1="36" y1="70" x2="104" y2="70" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85" />
          <line x1="42" y1="53" x2="98" y2="53" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
          <line x1="42" y1="87" x2="98" y2="87" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
          {/* Connected device nodes */}
          <circle cx="24" cy="36" r="12" fill="url(#illPurple)" />
          <rect x="19" y="30" width="10" height="12" rx="2" fill="#FFF" />
          <circle cx="116" cy="36" r="12" fill="url(#illGold)" />
          <rect x="109" y="31" width="14" height="10" rx="2" fill="#FFF" />
          <circle cx="26" cy="108" r="12" fill="url(#illGreen)" />
          <circle cx="26" cy="108" r="5" fill="#FFF" />
          <circle cx="114" cy="108" r="12" fill="url(#illOrange)" />
          <rect x="108" y="103" width="12" height="9" rx="2" fill="#FFF" />
          <line x1="34" y1="44" x2="46" y2="54" stroke="#7C5CE7" strokeWidth="3" strokeDasharray="4 3" />
          <line x1="106" y1="44" x2="94" y2="54" stroke="#FFC857" strokeWidth="3" strokeDasharray="4 3" />
          <line x1="35" y1="99" x2="48" y2="88" stroke="#42B883" strokeWidth="3" strokeDasharray="4 3" />
          <line x1="104" y1="99" x2="92" y2="88" stroke="#FF8A3D" strokeWidth="3" strokeDasharray="4 3" />
        </g>
      );

    case 'search-info':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E9F2FF" />
          <rect x="26" y="32" width="76" height="58" rx="14" fill="#FFF" stroke="#B7D4FF" strokeWidth="3" />
          <rect x="34" y="42" width="44" height="8" rx="4" fill="#D4E6FF" />
          <rect x="34" y="56" width="58" height="6" rx="3" fill="#E8F1FF" />
          <rect x="34" y="68" width="48" height="6" rx="3" fill="#E8F1FF" />
          <circle cx="88" cy="84" r="24" fill="url(#illBlue)" />
          <circle cx="88" cy="84" r="16" fill="#E6F4FF" />
          <path d="M104 100 L120 116" stroke="#1E5EC2" strokeWidth="10" strokeLinecap="round" />
          <circle cx="82" cy="78" r="4" fill="#FFF" />
        </g>
      );

    case 'send-message':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#F1ECFF" />
          <rect x="22" y="34" width="68" height="44" rx="16" fill="url(#illPurple)" />
          <polygon points="34,76 48,76 34,90" fill="#7C5CE7" />
          <circle cx="42" cy="56" r="4.5" fill="#FFF" />
          <circle cx="56" cy="56" r="4.5" fill="#FFF" />
          <circle cx="70" cy="56" r="4.5" fill="#FFF" />
          <rect x="52" y="68" width="66" height="40" rx="15" fill="url(#illGold)" />
          <polygon points="104,106 92,106 106,118" fill="#FFC857" />
          <path d="M68 88 L82 96 L102 80" fill="none" stroke="#FFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'watch-video':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFF2E8" />
          <rect x="22" y="34" width="96" height="66" rx="16" fill="url(#illOrange)" />
          <rect x="29" y="41" width="82" height="52" rx="11" fill="#FFF7F0" />
          <circle cx="70" cy="67" r="19" fill="url(#illBlue)" />
          <polygon points="65,58 80,67 65,76" fill="#FFF" />
          <rect x="34" y="106" width="72" height="8" rx="4" fill="#FFD3B3" />
          <rect x="34" y="106" width="42" height="8" rx="4" fill="url(#illBlue)" />
        </g>
      );

    case 'ebook':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8FAF2" />
          <rect x="32" y="22" width="76" height="96" rx="14" fill="url(#illGreen)" />
          <rect x="39" y="30" width="62" height="76" rx="9" fill="#FFF" />
          <rect x="46" y="40" width="48" height="22" rx="6" fill="#D5F6E6" />
          <path d="M56 54 L64 46 L72 52 L82 44" fill="none" stroke="#42B883" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="46" y="70" width="48" height="6" rx="3" fill="#BFEAD6" />
          <rect x="46" y="82" width="38" height="6" rx="3" fill="#BFEAD6" />
          <circle cx="70" cy="112" r="3.5" fill="#FFF" />
        </g>
      );

    case 'remote-learning':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFEBF0" />
          <rect x="24" y="32" width="92" height="60" rx="14" fill="url(#illBlue)" />
          <rect x="31" y="39" width="78" height="46" rx="9" fill="#F4F8FF" />
          <circle cx="70" cy="56" r="11" fill="#FFC857" />
          <path d="M52 80 Q70 67 88 80" fill="url(#illPurple)" />
          <polygon points="18,96 122,96 112,110 28,110" fill="#B9D3FA" />
          <polygon points="70,18 96,28 70,38 44,28" fill="url(#illPink)" />
        </g>
      );

    case 'tech-wifi':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8F2FF" />
          <path d="M28 56 Q70 20 112 56" fill="none" stroke="url(#illBlue)" strokeWidth="10" strokeLinecap="round" />
          <path d="M42 74 Q70 46 98 74" fill="none" stroke="url(#illPurple)" strokeWidth="10" strokeLinecap="round" />
          <path d="M55 91 Q70 74 85 91" fill="none" stroke="url(#illGreen)" strokeWidth="10" strokeLinecap="round" />
          <circle cx="70" cy="108" r="9" fill="url(#illGold)" />
        </g>
      );

    case 'tech-email':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#F1ECFF" />
          <rect x="24" y="42" width="92" height="60" rx="14" fill="url(#illPurple)" />
          <path d="M28 46 L70 76 L112 46" fill="none" stroke="#FFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="106" cy="40" r="14" fill="url(#illGold)" />
          <text x="106" y="45" textAnchor="middle" fill="#7A4E00" fontSize="14" fontWeight="900">@</text>
        </g>
      );

    case 'tech-video':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8FAF2" />
          <rect x="20" y="42" width="74" height="56" rx="14" fill="url(#illGreen)" />
          <polygon points="94,56 122,42 122,98 94,84" fill="url(#illBlue)" />
          <circle cx="57" cy="64" r="11" fill="#FFF" />
          <path d="M41 88 Q57 76 73 88" fill="#FFF" />
          <circle cx="34" cy="54" r="4" fill="#FFC857" />
        </g>
      );

    case 'tech-map':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFF3E8" />
          <polygon points="24,42 54,32 86,42 116,32 116,100 86,110 54,100 24,110" fill="#FFF" stroke="#FFD0A8" strokeWidth="3" />
          <path d="M36 90 Q60 66 76 74 T106 54" fill="none" stroke="#42B883" strokeWidth="5" strokeDasharray="6 4" strokeLinecap="round" />
          <path d="M70 24 C56 24 46 34 46 47 C46 64 70 84 70 84 C70 84 94 64 94 47 C94 34 84 24 70 24 Z" fill="url(#illOrange)" />
          <circle cx="70" cy="47" r="9" fill="#FFF" />
        </g>
      );

    case 'tech-online-edu':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFEBF0" />
          <rect x="24" y="42" width="92" height="62" rx="12" fill="url(#illPink)" />
          <rect x="32" y="50" width="76" height="46" rx="8" fill="#FFF" />
          <polygon points="70,18 104,31 70,44 36,31" fill="url(#illBlue)" />
          <rect x="96" y="32" width="4" height="18" fill="#FFC857" />
          <circle cx="98" cy="51" r="4" fill="#FFC857" />
          <rect x="44" y="62" width="52" height="7" rx="3.5" fill="#FFD1DC" />
          <rect x="44" y="75" width="38" height="7" rx="3.5" fill="#B7D4FF" />
        </g>
      );

    case 'tech-cloud':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E6F8FF" />
          <path
            d="M42 88 H98 C108 88 115 80 115 71 C115 62 108 55 99 54 C96 40 84 31 70 31 C55 31 43 41 41 55 C32 56 25 63 25 72 C25 81 33 88 42 88 Z"
            fill="url(#illBlue)"
          />
          <rect x="52" y="74" width="36" height="34" rx="8" fill="#FFF" stroke="#85C7FF" strokeWidth="3" />
          <path d="M70 98 L70 82 M63 89 L70 82 L77 89" fill="none" stroke="#42B883" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'prof-teacher':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#E8F2FF" />
          {/* Chalkboard / smartboard */}
          <rect x="22" y="26" width="96" height="58" rx="10" fill="url(#illGreen)" stroke="#FFF" strokeWidth="3" />
          <text x="70" y="47" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="900">A B C</text>
          <line x1="36" y1="58" x2="72" y2="58" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          {/* Teacher character */}
          <circle cx="70" cy="76" r="16" fill="#FFD7B5" />
          <path d="M54 74 Q70 54 86 74" fill="#4E342E" />
          <circle cx="64" cy="76" r="2.2" fill="#2B2B2B" />
          <circle cx="76" cy="76" r="2.2" fill="#2B2B2B" />
          <path d="M65 83 Q70 87 75 83" fill="none" stroke="#D96B52" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M44 118 C44 98 96 98 96 118 Z" fill="url(#illBlue)" />
          {/* Book */}
          <rect x="78" y="96" width="26" height="20" rx="4" fill="url(#illGold)" />
        </g>
      );

    case 'prof-doctor':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#E8FAF2" />
          {/* Medical Cross Badge */}
          <circle cx="104" cy="36" r="15" fill="url(#illPink)" />
          <rect x="101" y="28" width="6" height="16" rx="2" fill="#FFF" />
          <rect x="96" y="33" width="16" height="6" rx="2" fill="#FFF" />
          {/* Doctor */}
          <circle cx="70" cy="58" r="18" fill="#FFD7B5" />
          <rect x="52" y="34" width="36" height="14" rx="5" fill="#FFF" stroke="#BFEAD6" strokeWidth="2" />
          <circle cx="70" cy="41" r="4" fill="url(#illBlue)" />
          <circle cx="64" cy="59" r="2.3" fill="#2B2B2B" />
          <circle cx="76" cy="59" r="2.3" fill="#2B2B2B" />
          <path d="M65 66 Q70 70 75 66" fill="none" stroke="#D96B52" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 118 C38 86 102 86 102 118 Z" fill="#FFFFFF" stroke="#BFEAD6" strokeWidth="3" />
          {/* Stethoscope */}
          <path d="M55 86 Q55 104 70 104 Q85 104 85 86" fill="none" stroke="url(#illBlue)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="70" cy="107" r="6" fill="url(#illGold)" />
        </g>
      );

    case 'prof-farmer':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#EEFAEA" />
          {/* Sun */}
          <circle cx="106" cy="34" r="13" fill="url(#illGold)" />
          {/* Farmer */}
          <circle cx="68" cy="60" r="17" fill="#FFD2A8" />
          {/* Straw Hat */}
          <ellipse cx="68" cy="48" rx="30" ry="7" fill="url(#illGold)" />
          <path d="M50 47 C50 32 86 32 86 47 Z" fill="#F2B738" />
          <circle cx="62" cy="61" r="2.3" fill="#2B2B2B" />
          <circle cx="74" cy="61" r="2.3" fill="#2B2B2B" />
          <path d="M63 68 Q68 72 73 68" fill="none" stroke="#C96444" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 118 C38 86 98 86 98 118 Z" fill="url(#illGreen)" />
          {/* Tablet with weather */}
          <rect x="82" y="84" width="32" height="24" rx="5" fill="#2878E8" />
          <circle cx="94" cy="94" r="4" fill="#FFC857" />
          <path d="M97 99 H107 C109 99 109 94 105 94" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'prof-builder':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#FFF3E8" />
          <circle cx="70" cy="60" r="17" fill="#FFD2A8" />
          {/* Hard hat */}
          <path d="M48 54 C48 33 92 33 92 54 Z" fill="url(#illGold)" />
          <rect x="44" y="51" width="52" height="7" rx="3.5" fill="#E8A41C" />
          <circle cx="64" cy="62" r="2.3" fill="#2B2B2B" />
          <circle cx="76" cy="62" r="2.3" fill="#2B2B2B" />
          <path d="M65 69 Q70 73 75 69" fill="none" stroke="#C96444" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 118 C38 86 102 86 102 118 Z" fill="url(#illOrange)" />
          {/* Digital blueprint */}
          <rect x="80" y="84" width="36" height="28" rx="5" fill="url(#illBlue)" stroke="#FFF" strokeWidth="2" />
          <rect x="86" y="92" width="14" height="14" fill="none" stroke="#FFF" strokeWidth="2" />
          <polygon points="84,92 93,86 102,92" fill="none" stroke="#FFC857" strokeWidth="2" />
        </g>
      );

    case 'prof-chef':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#FFEBF0" />
          {/* Chef Hat */}
          <path
            d="M48 48 C42 40 48 28 60 30 C64 22 76 22 80 30 C92 28 98 40 92 48 Z"
            fill="#FFFFFF"
            stroke="#FFD1DC"
            strokeWidth="2.5"
          />
          <rect x="52" y="46" width="36" height="11" rx="3" fill="#FFF" stroke="#FFD1DC" strokeWidth="2" />
          <circle cx="70" cy="66" r="16" fill="#FFD7B5" />
          <circle cx="64" cy="65" r="2.3" fill="#2B2B2B" />
          <circle cx="76" cy="65" r="2.3" fill="#2B2B2B" />
          <path d="M65 73 Q70 77 75 73" fill="none" stroke="#D96B52" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 118 C40 88 100 88 100 118 Z" fill="#FFFFFF" stroke="#FFD1DC" strokeWidth="3" />
          <path d="M62 92 L70 98 L78 92" fill="none" stroke="url(#illPink)" strokeWidth="4" strokeLinecap="round" />
          {/* Recipe tablet */}
          <rect x="84" y="88" width="28" height="24" rx="5" fill="url(#illPink)" />
          <circle cx="98" cy="100" r="6" fill="#FFF" />
        </g>
      );

    case 'prof-seller':
      return (
        <g>
          <circle cx="70" cy="70" r="56" fill="#F1ECFF" />
          {/* Shop awning */}
          <rect x="26" y="30" width="88" height="22" rx="8" fill="url(#illPurple)" />
          <circle cx="40" cy="52" r="8" fill="#7C5CE7" />
          <circle cx="56" cy="52" r="8" fill="#FFC857" />
          <circle cx="72" cy="52" r="8" fill="#7C5CE7" />
          <circle cx="88" cy="52" r="8" fill="#FFC857" />
          <circle cx="104" cy="52" r="8" fill="#7C5CE7" />
          {/* Seller */}
          <circle cx="64" cy="72" r="15" fill="#FFD7B5" />
          <circle cx="59" cy="71" r="2.2" fill="#2B2B2B" />
          <circle cx="69" cy="71" r="2.2" fill="#2B2B2B" />
          <path d="M60 78 Q64 81 68 78" fill="none" stroke="#C96444" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M38 116 C38 92 90 92 90 116 Z" fill="url(#illBlue)" />
          {/* Shopping Bag / Order */}
          <rect x="84" y="82" width="30" height="32" rx="6" fill="url(#illGold)" />
          <path d="M92 82 C92 73 106 73 106 82" fill="none" stroke="#D99416" strokeWidth="3.5" />
          <path d="M93 98 L98 103 L107 93" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'benefit-knowledge':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8F2FF" />
          <path d="M30 44 L70 52 L110 44 L110 98 L70 106 L30 98 Z" fill="url(#illBlue)" />
          <path d="M36 48 L70 55 L104 48 L104 94 L70 101 L36 94 Z" fill="#FFF" />
          <line x1="70" y1="55" x2="70" y2="101" stroke="#B7D4FF" strokeWidth="3" />
          <circle cx="70" cy="30" r="12" fill="url(#illGold)" />
          <path d="M70 22 L73 28 L79 29 L74 33 L75 39 L70 36 L65 39 L66 33 L61 29 L67 28 Z" fill="#FFF" />
        </g>
      );

    case 'benefit-fast':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#F1ECFF" />
          <path d="M70 22 C86 38 92 60 84 84 L56 84 C48 60 54 38 70 22 Z" fill="url(#illPurple)" />
          <circle cx="70" cy="54" r="10" fill="#FFF" />
          <circle cx="70" cy="54" r="6" fill="url(#illBlue)" />
          <polygon points="56,74 40,92 56,88" fill="url(#illGold)" />
          <polygon points="84,74 100,92 84,88" fill="url(#illGold)" />
          <path d="M62 88 L70 114 L78 88 Z" fill="url(#illOrange)" />
        </g>
      );

    case 'benefit-chat':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8FAF2" />
          <circle cx="44" cy="58" r="18" fill="url(#illBlue)" />
          <circle cx="44" cy="54" r="6" fill="#FFF" />
          <path d="M33 70 Q44 62 55 70" fill="#FFF" />
          <circle cx="96" cy="58" r="18" fill="url(#illGreen)" />
          <circle cx="96" cy="54" r="6" fill="#FFF" />
          <path d="M85 70 Q96 62 107 70" fill="#FFF" />
          <path d="M46 92 Q70 112 94 92" fill="none" stroke="url(#illGold)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="70" cy="40" r="9" fill="url(#illPink)" />
        </g>
      );

    case 'benefit-map':
      return renderIllustrationContent('tech-map');

    case 'benefit-easy':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFEBF0" />
          <circle cx="70" cy="70" r="36" fill="url(#illGreen)" />
          <path d="M52 70 L65 83 L90 55" fill="none" stroke="#FFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="104" cy="34" r="10" fill="url(#illGold)" />
        </g>
      );

    case 'safe-password':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8F2FF" />
          <path d="M50 56 V44 C50 32 90 32 90 44 V56" fill="none" stroke="url(#illPurple)" strokeWidth="10" strokeLinecap="round" />
          <rect x="38" y="54" width="64" height="50" rx="14" fill="url(#illBlue)" />
          <circle cx="70" cy="75" r="8" fill="url(#illGold)" />
          <rect x="67" y="80" width="6" height="14" rx="3" fill="url(#illGold)" />
        </g>
      );

    case 'safe-privacy':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#F1ECFF" />
          <path d="M70 24 L106 38 V68 C106 92 70 112 70 112 C70 112 34 92 34 68 V38 Z" fill="url(#illPurple)" />
          <circle cx="70" cy="56" r="11" fill="#FFF" />
          <path d="M52 84 Q70 70 88 84" fill="#FFF" />
          <circle cx="100" cy="96" r="14" fill="url(#illGold)" />
          <path d="M94 96 L98 100 L106 91" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'safe-links':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFF3E8" />
          <polygon points="70,26 114,102 26,102" fill="url(#illGold)" stroke="#E89A17" strokeWidth="4" strokeLinejoin="round" />
          <rect x="66" y="52" width="8" height="26" rx="4" fill="#593700" />
          <circle cx="70" cy="88" r="5" fill="#593700" />
        </g>
      );

    case 'safe-adults':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#E8FAF2" />
          <circle cx="54" cy="52" r="15" fill="url(#illBlue)" />
          <path d="M32 104 C32 76 76 76 76 104 Z" fill="url(#illBlue)" />
          <circle cx="92" cy="64" r="12" fill="url(#illGreen)" />
          <path d="M74 104 C74 82 110 82 110 104 Z" fill="url(#illGreen)" />
          <circle cx="74" cy="34" r="11" fill="url(#illGold)" />
          <text x="74" y="39" textAnchor="middle" fill="#694800" fontSize="14" fontWeight="900">!</text>
        </g>
      );

    case 'safe-verify':
      return (
        <g>
          <circle cx="70" cy="70" r="54" fill="#FFEBF0" />
          <rect x="28" y="34" width="66" height="72" rx="12" fill="#FFF" stroke="#FFC0CE" strokeWidth="3" />
          <rect x="38" y="48" width="46" height="8" rx="4" fill="#FFE0E7" />
          <rect x="38" y="64" width="38" height="8" rx="4" fill="#FFE0E7" />
          <circle cx="92" cy="84" r="22" fill="url(#illPink)" />
          <circle cx="92" cy="84" r="14" fill="#FFF" />
          <text x="92" y="89" textAnchor="middle" fill="#E85D75" fontSize="18" fontWeight="900">?</text>
        </g>
      );
  }
}
