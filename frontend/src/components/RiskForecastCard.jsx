import React from 'react';
import { Sun, CloudRain, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

export default function RiskForecastCard({ temperature, moisture, language = "en" }) {
  // 1. Calculate disaster type dynamically based on live data
  let activeType = "safe";
  if (moisture >= 75) {
    activeType = "flood";
  } else if (moisture <= 35 && temperature >= 35) {
    activeType = "heat";
  }

  // 2. Updated data with the new Duration tags
  const forecasts = {
    heat: {
      en: {
        title: "Heatwave & Drought Risk",
        desc: "Temperatures exceeding safe limits. Reduce midday irrigation to prevent scorch and increase evening water volume.",
        duration: "Expected Duration: Sept 18, 2:00 PM to Sept 20, 6:00 PM",
        icon: Sun,
        color: "text-amber-600",
        border: "border-l-4 border-amber-500",
        bg: "bg-amber-50"
      },
      hi: {
        title: "गंभीर सूखा और हीटवेव अलर्ट",
        desc: "तापमान सुरक्षित सीमा से अधिक है। फसल को झुलसने से बचाने के लिए तुरंत सिंचाई शुरू करें।",
        duration: "अनुमानित अवधि: 18 सितंबर, दोपहर 2:00 बजे से 20 सितंबर, शाम 6:00 बजे तक",
        icon: Sun,
        color: "text-amber-600",
        border: "border-l-4 border-amber-500",
        bg: "bg-amber-50"
      }
    },
    flood: {
      en: {
        title: "Flood & Waterlogging Alert",
        desc: "Field moisture exceeded 75%. High risk of root rot! Disengage irrigation immediately.",
        duration: "Expected Duration: 24 Hours of heavy rainfall",
        icon: CloudRain,
        color: "text-blue-600",
        border: "border-l-4 border-blue-500",
        bg: "bg-blue-50"
      },
      hi: {
        title: "बाढ़ और जलभराव की चेतावनी",
        desc: "खेत में नमी का स्तर 75% से अधिक हो गया है। जड़ सड़ने का खतरा! पंप तुरंत बंद करें।",
        duration: "अनुमानित अवधि: अगले 24 घंटे भारी बारिश",
        icon: CloudRain,
        color: "text-blue-600",
        border: "border-l-4 border-blue-500",
        bg: "bg-blue-50"
      }
    },
    safe: {
      en: {
        title: "Field Conditions Optimal",
        desc: "Temperature and moisture levels are within safe, productive thresholds.",
        duration: null,
        icon: CheckCircle2,
        color: "text-green-600",
        border: "border-l-4 border-green-500",
        bg: "bg-green-50"
      },
      hi: {
        title: "खेत की स्थिति सामान्य है",
        desc: "तापमान और नमी का स्तर सुरक्षित सीमा के भीतर है।",
        duration: null,
        icon: CheckCircle2,
        color: "text-green-600",
        border: "border-l-4 border-green-500",
        bg: "bg-green-50"
      }
    }
  };

  const activeData = forecasts[activeType][language] || forecasts[activeType].en;
  const IconComponent = activeData.icon;

  return (
    <div className={`flex flex-col sm:flex-row sm:items-start justify-between p-4 rounded-xl shadow-sm mb-4 transition-all duration-500 ${activeData.bg} ${activeData.border}`}>
      <div className="flex items-start space-x-4">
        <div className={`mt-1 ${activeData.color}`}>
          <IconComponent className={activeType !== 'safe' ? "animate-pulse" : ""} size={24} />
        </div>
        <div>
          <h3 className={`font-bold text-base flex items-center space-x-2 ${activeData.color}`}>
            {activeType !== 'safe' && <AlertTriangle size={16} className="mr-1" />}
            {activeData.title}
          </h3>
          <p className="text-sm mt-1 text-soil-ink/80">{activeData.desc}</p>
        </div>
      </div>
      
      {/* NEW: Duration Tag (Only shows during danger) */}
      {activeData.duration && (
        <div className={`mt-3 sm:mt-0 self-start sm:self-center inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-white/60 border border-soil-ink/5 ${activeData.color}`}>
          <Clock size={14} />
          <span className="text-xs font-bold">{activeData.duration}</span>
        </div>
      )}
    </div>
  );
}