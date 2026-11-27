// ✏️ الملف ده الوحيد اللي بتعدله لكل عميل
// الصور: public/photos   |   الأغنية: public/love.mp3

export const asset = (p) => `${import.meta.env.BASE_URL}${p}`

export const CONFIG = {
  name: 'حبيبتي',                          // اسم المرسل اللي بيظهر فوق
  avatar: asset('photos/avatar.jpg'),     // صورته (لو مش موجودة بيظهر أول حرف)
  music: asset('love.mp3'),

  // شاشة القفل
  lock: { time: '12:00', date: 'Friday، 22 November', text: '9+ new messages' },
  clock: { h: 9, m: 41 },                 // وقت أول رسالة في الشات

  // الرسائل بالترتيب. الأنواع: text / image / voice / final
  messages: [
    { type: 'text', text: 'عامل ايه ياحبيبي' },
    { type: 'text', text: 'كنت عايزه أقولك حاجة ' },
    { type: 'image', src: asset('photos/1.jpg') , react: true},
    { type: 'text', text: 'الصورة دي بفتحها كل ما توحشني' },
    { type: 'voice', duration: '٠:٢٤' },
    { type: 'text', text: 'ودي الأغنية اللي بتفكرني بيك' },
    { type: 'text', text: 'انهارده احلي يوم في حياتي عشان عيد ميلادك' },
    { type: 'text', text: 'عايزه اقولك اني بحبك اوي ونفسي تفضل معايا ع طول' },
    { type: 'image', src: asset('photos/2.jpg') },
    {
      type: 'final',
      title: 'كل سنة وإنت حياتي',
      text: 'أنا مش بعرف أعبر كتير بالكلام،\nبس كل حاجة حلوة في حياتي فيها إنت.\nبحبك.',
    },
  ],

  reply: 'وأنا كمان بحبك ♥',
  hintReply: 'اضغط ♥ وردّ عليه',
  replay: 'شاهد من الأول',
  credit: { label: '4U Celebrations', url: 'https://mohvmed-imvm.github.io/4U-celebration/' },
}
