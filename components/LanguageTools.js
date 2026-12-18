'use client';

import { useEffect, useState } from 'react';

const sw = {
  'About': 'Kuhusu sisi', 'What we do': 'Tunachofanya', 'Activities': 'Shughuli', 'Leadership': 'Uongozi', 'Membership': 'Uanachama', 'Contact': 'Mawasiliano', 'Donate': 'Changia', 'Menu': 'Menyu',
  'One body, many churches,': 'Mwili mmoja, makanisa mengi,', 'one Yathui.': 'Yathui moja.',
  'Pastors and preachers from different denominations, standing together to serve one God, support one another and serve our community.': 'Wachungaji na wahubiri kutoka madhehebu mbalimbali, wakiwa pamoja kumtumikia Mungu mmoja, kusaidiana na kulitumikia jamii yetu.',
  'Join the forum': 'Jiunge na jukwaa', 'Who we are': 'Sisi ni nani', 'Founded': 'Ilianzishwa', 'Where we serve': 'Tunatumikia wapi', 'Registered with': 'Imesajiliwa na',
  'Our vision': 'Maono yetu', 'Our mission': 'Dhamira yetu', 'Read our story': 'Soma historia yetu', 'What we do': 'Tunachofanya',
  'Nine commitments guide the forum’s work with pastors and with the community.': 'Ahadi tisa zinaongoza kazi ya jukwaa kwa wachungaji na jamii.', 'Nine commitments guide the forum\'s work with pastors and with the community.': 'Ahadi tisa zinaongoza kazi ya jukwaa kwa wachungaji na jamii.',
  'See all commitments': 'Tazama ahadi zote', 'How members come together': 'Jinsi wanachama wanavyoshirikiana', 'Are you a preacher in Yathui or Machakos?': 'Je, wewe ni mhubiri Yathui au Machakos?',
  'Any preacher or preacher’s assistant with a place of worship can join. Find out what membership asks of you.': 'Mhubiri au msaidizi wa mhubiri mwenye mahali pa ibada anaweza kujiunga. Jua masharti ya uanachama.', 'Any preacher or preacher\'s assistant with a place of worship can join. Find out what membership asks of you.': 'Mhubiri au msaidizi wa mhubiri mwenye mahali pa ibada anaweza kujiunga. Jua masharti ya uanachama.',
  'Membership requirements': 'Masharti ya uanachama', 'Contact the officials': 'Wasiliana na viongozi',
  'About the forum': 'Kuhusu jukwaa', 'Preachers from many denominations, one shared calling.': 'Wahubiri kutoka madhehebu mengi, wito mmoja wa pamoja.', 'Our story': 'Historia yetu', 'What we hold to': 'Tunachokiamini',
  'Activities': 'Shughuli', 'How members save, give and meet together through the year.': 'Jinsi wanachama wanavyoweka akiba, kuchangia na kukutana mwaka mzima.', 'Events and news': 'Matukio na habari', 'Upcoming meetings, trainings, barazas and news from the forum will be posted here soon.': 'Mikutano, mafunzo, mabaraza na habari zijazo za jukwaa zitawekwa hapa hivi karibuni.',
  'The committee is accountable to the members and transparent in how it serves them.': 'Kamati inawajibika kwa wanachama na iko wazi kuhusu jinsi inavyowahudumia.', 'Office bearers': 'Viongozi wa ofisi', 'Photo to be added': 'Picha itaongezwa', 'Name to be added': 'Jina litaongezwa', 'Reach the officials': 'Wasiliana na viongozi',
  'Who can join, and what the group asks of its members.': 'Nani anaweza kujiunga na masharti ya wanachama.', 'What you need to know before joining': 'Mambo unayopaswa kujua kabla ya kujiunga', 'How to join': 'Jinsi ya kujiunga', 'Online registration is coming soon. For now, call the Secretary or Chairperson to register and ask about the next meeting.': 'Usajili wa mtandaoni utaanza hivi karibuni. Kwa sasa, mpigie simu Katibu au Mwenyekiti kujisajili na kuuliza kuhusu mkutano ujao.', 'See contact numbers': 'Tazama nambari za mawasiliano',
  'Call any of the officials. We serve Yathui Division, Machakos County.': 'Piga simu kwa kiongozi yeyote. Tunahudumia Divisheni ya Yathui, Kaunti ya Machakos.', 'Call the officials': 'Wapigie viongozi simu', 'Send a message': 'Tuma ujumbe', 'An online message form is coming soon. Until then, please call.': 'Fomu ya ujumbe mtandaoni itapatikana hivi karibuni. Kwa sasa, tafadhali piga simu.',
  'Pages': 'Kurasa', 'Call us': 'Tupigie simu', 'Admin': 'Msimamizi', 'Non-political and non-profit.': 'Si ya kisiasa na si ya kutafuta faida.',
  'Empower pastors and preachers': 'Wawezeshe wachungaji na wahubiri', 'Strengthen pastors and preachers spiritually, economically and physically.': 'Waimarishe wachungaji na wahubiri kiroho, kiuchumi na kimwili.',
  'Reach needy cases': 'Wasaidie wenye mahitaji', 'Reach people in need within the community and give them practical support.': 'Wafikie watu wenye mahitaji katika jamii na kuwapa msaada wa vitendo.',
  'Preach sound doctrine': 'Fundisha mafundisho sahihi', 'Support one another to teach and preach the sound doctrine of the Bible.': 'Saidianeni kufundisha na kuhubiri mafundisho sahihi ya Biblia.',
  'Unity and fellowship': 'Umoja na ushirika', 'Mobilise local preachers and clergy in Yathui Division and the wider Machakos County to build the unity of the body of Christ, with a supportive network for ministry leaders.': 'Waunganishe wahubiri na viongozi wa dini katika Divisheni ya Yathui na Kaunti ya Machakos kujenga umoja wa mwili wa Kristo na mtandao wa kusaidia viongozi wa huduma.',
  'Community involvement': 'Kushiriki katika jamii', 'Take part in community programmes and outreach that benefit people in need: supporting charitable initiatives, schools and health clinics, and helping build social amenities and address local challenges.': 'Shiriki katika mipango ya jamii inayowafaidi wenye mahitaji: saidia shughuli za hisani, shule na kliniki, jenga huduma za kijamii na kutatua changamoto za eneo.',
  'Moral and spiritual guidance': 'Mwongozo wa maadili na kiroho', 'Share right social values and Christian ethics, helping people know the truth and reducing lawlessness and insecurity by building a strong moral and spiritual foundation.': 'Fundisha maadili mema ya kijamii na Kikristo, saidia watu kujua ukweli na kupunguza uhalifu na ukosefu wa usalama kwa kujenga msingi imara wa maadili na kiroho.',
  'Advocacy and governance': 'Utetezi na utawala', 'Peacemaking and coexistence': 'Ujenzi wa amani na kuishi pamoja', 'Pastoral support and training': 'Msaada na mafunzo ya kichungaji',
  'Faith in action, together.': 'Imani kwa vitendo, pamoja.', 'Explore the ways our pastors serve one another and the wider community.': 'Jifunze jinsi wachungaji wetu wanavyosaidiana na kulitumikia jamii kwa jumla.', 'Our shared work': 'Kazi yetu ya pamoja',
  'Biblical foundation': 'Msingi wa Biblia', 'Unity and love': 'Umoja na upendo', 'Prayer and surrender': 'Maombi na kujisalimisha kwa Mungu',
  'Chairperson': 'Mwenyekiti', 'Vice-Chairperson': 'Naibu Mwenyekiti', 'Secretary': 'Katibu', 'Vice-Secretary': 'Naibu Katibu', 'Treasurer': 'Mweka Hazina', 'Patron': 'Mlezi', 'Co-ordinator': 'Mratibu', 'Committee member': 'Mjumbe wa kamati',
};

const en = Object.fromEntries(Object.entries(sw).map(([english, kiswahili]) => [kiswahili, english]));
const storageKey = 'yathui-language';

function translatePage(language) {
  const dictionary = language === 'sw' ? sw : en;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  let node;
  while ((node = walker.nextNode())) {
    const original = node.nodeValue;
    const trimmed = original.trim();
    const translated = dictionary[trimmed];
    if (translated) node.nodeValue = original.replace(trimmed, translated);
  }
  document.documentElement.lang = language === 'sw' ? 'sw' : 'en';
}

export default function LanguageTools() {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem(storageKey) === 'sw' ? 'sw' : 'en';
    setLanguage(saved);
    translatePage(saved);
    const observer = new MutationObserver(() => translatePage(localStorage.getItem(storageKey) || 'en'));
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  function toggleLanguage() {
    const next = language === 'en' ? 'sw' : 'en';
    localStorage.setItem(storageKey, next);
    setLanguage(next);
    translatePage(next);
  }

  return (
    <button className="language-switch" type="button" onClick={toggleLanguage} aria-label={language === 'en' ? 'Switch language to Kiswahili' : 'Badili lugha iwe Kiingereza'}>
      <span aria-hidden="true">文</span> {language === 'en' ? 'Kiswahili' : 'English'}
    </button>
  );
}
