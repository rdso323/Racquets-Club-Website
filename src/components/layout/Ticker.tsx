import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const HARDCODED_TICKER = "BWF WORLD TOUR FINALS: A. Antonsen 🇩🇰 d. A. Farhan 🇮🇩 21-9, 21-9 (New World No. 1) | Wang Z. 🇨🇳 d. Chen Y. 🇨🇳 21-19, 21-7 | WTT FINALS HONG KONG: H. Calderano 🇧🇷 d. S. Togami 🇯🇵 4-3 | Wang C. & Sun Y. 🇨🇳 win Mixed Doubles 3-1 | SQUASH HK OPEN: M. Asal 🇪🇬 d. P. Coll 🇳🇿 11-9, 11-6, 11-5 | N. El Sherbini 🇪🇬 d. H. El Hammamy 🇪🇬 3-2 | NEXT GEN ATP FINALS: M. Landaluce 🇪🇸 d. D. Blanch 🇺🇸 4-0, 4-2, 3-4(4), 4-2 | PICKLEBALL: PPA Veolia Malibu Showcase underway | B. Johns & Y. Funemizo win Tokyo Challenger";

const Ticker = () => {
    const [tickerText, setTickerText] = useState(HARDCODED_TICKER);

    // Try to load from Firestore, fall back to hardcoded
    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, 'settings', 'ticker'), (docSnap) => {
            if (docSnap.exists() && docSnap.data().text && docSnap.data().text.trim().length > 0) {
                setTickerText(docSnap.data().text);
            }
        }, (error) => {
            console.warn("Could not load ticker from Firestore, using default.", error);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="bg-[#001A57] text-white text-sm py-2 overflow-hidden border-b-2 border-green-700 shadow-md">
            <div
                className="whitespace-nowrap inline-flex animate-marquee hover:[animation-play-state:paused] will-change-transform"
                style={{
                    width: 'max-content',
                    animationDuration: `${Math.max(30, Math.round(tickerText.length * 0.08))}s`
                }}
            >
                <div
                    className="flex-shrink-0 pr-12"
                    dangerouslySetInnerHTML={{ __html: tickerText }}
                />
                <div
                    className="flex-shrink-0 pr-12"
                    dangerouslySetInnerHTML={{ __html: tickerText }}
                />
            </div>
        </div>
    );
};

export default Ticker;
