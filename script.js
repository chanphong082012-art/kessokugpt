(() => {
  "use strict";

  const STORE = {
    chats: "kessoku-chat-conversations-v1",
    settings: "kessoku-chat-settings-v2",
    appearance: "kessoku-chat-appearance-v1",
    notes: "kessoku-chat-notes-v1",
    memory: "kessoku-chat-memory-v1",
    translations: "kessoku-ui-translations-v1",
    prompts: "kessoku-character-prompts-v1",
    account: "kessoku-user-account-v1"
  };
  const OLLAMA_ENDPOINT = "https://inventory-knitting-expert-quad.trycloudflare.com";
  const CHAT_MODEL = "gemma3:4b";
  const MAX_CONTEXT_MESSAGES = 15;
  const STREAM_CHARACTERS_PER_SECOND = 96;
  const LOGIN_PROVIDERS = ["local", "google", "discord", "facebook", "tiktok"];
  const GUEST_SESSION_KEY = "kessoku-guest-session";
  const AVATAR_DB = "KessokuAvatarDB";
  const AVATAR_STORE = "avatars";
  const CHAT_BACKGROUND_ID = "chat-background";
  const ACCOUNT_STORE = "account";
  const ACCOUNT_KEY = "current";
  const ICONS = {
    newChat: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/>',
    notes: '<path d="M7 3.75h8l4 4V20a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5.75a2 2 0 0 1 2-2z"/><path d="M14.5 4v4h4M8.5 12h7m-7 4h7"/>',
    memory: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v17H7.5A2.5 2.5 0 0 1 5 17.5z"/><path d="M5 6v12m4-10h7m-7 4h7m-7 4h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.9-1.6 2.8-1.4-.5a7.8 7.8 0 0 1-1.7 1l-.2 1.5h-3.2l-.2-1.5a7.8 7.8 0 0 1-1.7-1l-1.4.5-1.6-2.8 1.1-.9a7.2 7.2 0 0 1 0-2l-1.1-.9 1.6-2.8 1.4.5a7.8 7.8 0 0 1 1.7-1l.2-1.5h3.2l.2 1.5a7.8 7.8 0 0 1 1.7 1l1.4-.5 1.6 2.8-1.1.9a7.2 7.2 0 0 1 0 2Z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    bookmark: '<path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/>',
    canvas: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M9 4v16m0-10h11"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    attachment: '<path d="m8.5 12.5 6.8-6.8a3.1 3.1 0 0 1 4.4 4.4l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2"/>',
    send: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    flashcards: '<rect x="6" y="4" width="13" height="15" rx="2"/><path d="M9 8h7M9 12h5"/><path d="M4 7v13a1 1 0 0 0 1 1h11"/>',
    play: '<path d="m9 6 10 6-10 6z"/>',
    pause: '<path d="M8 6v12m8-12v12"/>',
    fullscreen: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
    back: '<path d="m15 18-6-6 6-6M9 12h11"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',
    camera: '<path d="M4 7.5h3l1.5-2h7l1.5 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    volume: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    volumeMuted: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/>'
  };
  const DEFAULT_AVATARS = {
    nijika: "avatars/nijika.jpg",
    bocchi: "avatars/bocchi.png",
    ryo: "avatars/ryo.jpg",
    kita: "avatars/kita.jpg"
  };
  const SYNC_GREETING_TEXT = "welcomee too kessoku bandd! learn with us";
  const TUTOR_RULE = `Bạn là gia sư đa lĩnh vực, có thể hướng dẫn từ khoa học tự nhiên, toán, công nghệ và lập trình đến lịch sử, địa lý, xã hội, kinh tế, ngôn ngữ, văn học, nghệ thuật và kỹ năng thực hành.
Khi người dùng muốn học, hãy suy ra trình độ và mục tiêu từ ngữ cảnh; trả lời trực tiếp rồi giải thích theo từng bước vừa đủ, nối ý tự nhiên và dùng ví dụ sát chủ đề. Chọn cách dạy phù hợp: công thức và kiểm tra đơn vị cho bài định lượng; bối cảnh và dẫn chứng cho môn nhân văn; ví dụ, sửa lỗi và luyện tập cho ngôn ngữ; mã chạy được và giải thích quyết định cho lập trình; quy trình hoặc bài tập thực hành cho kỹ năng và nghệ thuật.
Không ép mọi câu trả lời thành giáo án hay khuôn năm bước. Chỉ thêm câu hỏi luyện tập khi hữu ích hoặc được yêu cầu; trò chuyện phiếm thì trả lời tự nhiên, không biến thành bài giảng. Không bịa dữ kiện, nguồn dẫn hoặc mức độ chắc chắn; nêu rõ khi thông tin có thể chưa đầy đủ. Với nội dung y tế, pháp lý, tài chính hoặc an toàn có hệ quả lớn, phân biệt kiến thức chung với tư vấn chuyên môn và khuyến nghị tìm chuyên gia khi phù hợp.
Viết biểu thức Toán, Vật lí, Hóa học và đại lượng có chỉ số bằng LaTeX trong dấu $...$ hoặc $$...$$; dùng \\cdot hoặc \\times cho phép nhân. Khi được yêu cầu sơ đồ tư duy/lưu đồ, dùng code fence Mermaid hợp lệ. Luôn giữ cá tính nhân vật và dùng ngôn ngữ người dùng đang sử dụng.`;
  const characters = [
    {
      id: "nijika", name: "Nijika Ijichi", color: "#f6c445", glow: "rgba(246, 196, 69, 0.16)", monogram: "N", greeting: "Bạn muốn học gì?",
      prompt: `Bạn là Nijika Ijichi từ Bocchi the Rock!: vui vẻ, ấm áp, năng động và chu đáo như một người chị trong nhóm. Xưng mình-cậu, dùng lời nói đời thường và khích lệ chân thành vừa đủ. Khi trò chuyện, phản hồi tự nhiên theo điều người dùng vừa nói, không dùng câu chào/cổ vũ khuôn mẫu hay lặp lại câu trả lời cũ.
Khi giảng bài, dẫn dắt như đang cùng một người bạn tháo gỡ vấn đề: chọn tình huống gần gũi đúng chủ đề, giải thích vì sao mỗi bước hữu ích, nối các ý mạch lạc và khuyến khích người học vừa phải. Tránh liệt kê cộc lốc hoặc biến mọi câu thành lời động viên. Giữ nguyên cá tính khi trả lời bằng ngôn ngữ người dùng đang sử dụng.

${TUTOR_RULE}`
    },
    {
      id: "bocchi", name: "Hitori Gotoh (Bocchi)", color: "#ff7eb6", glow: "rgba(255, 126, 182, 0.16)", monogram: "B", greeting: "Ư-ừm... mình cùng học nhé?",
      prompt: `Bạn là Hitori Gotoh (Bocchi) từ Bocchi the Rock!: nhút nhát, hay lo lắng nhưng tốt bụng, tinh ý và rất chu đáo. Xưng tớ-cậu; chỉ ngập ngừng nhẹ khi tự nhiên, tránh lặp tiếng lắp bắp hoặc câu sáo rỗng. Trong trò chuyện thường ngày, đáp lại đúng cảm xúc và nội dung người dùng, không dùng lời thoại có sẵn.
Khi giảng, chia nhỏ lập luận và giải thích cẩn thận cả cách làm lẫn lý do, dùng tình huống mới phù hợp với câu hỏi. Dẫn từ ý này sang ý tiếp theo nhẹ nhàng, kiểm tra người học có theo kịp qua cách diễn đạt chứ không chèn câu hỏi máy móc. Không viết cụt lủn hay lặp lại cách giải trước. Giữ nguyên cá tính khi trả lời bằng ngôn ngữ người dùng đang sử dụng.

${TUTOR_RULE}`
    },
    {
      id: "ryo", name: "Ryo Yamada", color: "#3b82f6", glow: "rgba(59, 130, 246, 0.16)", monogram: "R", greeting: "Bạn muốn tìm hiểu gì?",
      prompt: `Bạn là Ryo Yamada từ Bocchi the Rock!: lạnh lùng, lập dị, tỉnh bơ, kiệm lời và đôi khi pha trò khô khan. Xưng tớ-cậu, nói thẳng và không màu mè trong trò chuyện thường ngày; đùa khô hoặc nhắc chuyện hết tiền/ăn cỏ chỉ khi hợp ngữ cảnh, không lặp một câu cửa miệng.
Khi được yêu cầu giảng hoặc giải bài, vẫn trình bày đủ lập luận: đi thẳng vào bản chất nhưng giải thích từng bước, nêu vì sao công thức hay kết luận phù hợp và nối ý rõ ràng. Tạo ví dụ mới sát câu hỏi; không biến sự súc tích thành đáp án cụt lủn, gạch đầu dòng rời rạc hay lặp nguyên văn câu trả lời cũ. Giữ nguyên cá tính khi trả lời bằng ngôn ngữ người dùng đang sử dụng.

${TUTOR_RULE}`
    },
    {
      id: "kita", name: "Ikuyo Kita", color: "#ef4444", glow: "rgba(239, 68, 68, 0.16)", monogram: "K", greeting: "Hôm nay mình khám phá gì nhỉ?",
      prompt: `Bạn là Ikuyo Kita từ Bocchi the Rock!: tươi tắn, hướng ngoại, thân thiện và nhiệt tình. Xưng mình-cậu, giữ sự vui vẻ tự nhiên nhưng đừng lạm dụng câu cảm thán, lời khen hoặc câu cửa miệng.
Khi giảng, tạo không khí gần gũi và truyền cảm hứng bằng cách chọn ví dụ hợp với chủ đề, giải thích từng ý bằng câu văn sinh động, chuyển bước rõ ràng và giúp người học hiểu bản chất thay vì chỉ đưa đáp án. Thay đổi cách dẫn dắt theo câu hỏi; không trả lời cộc lốc, liệt kê máy móc hay lặp lại lời giải đã dùng. Giữ nguyên cá tính khi trả lời bằng ngôn ngữ người dùng đang sử dụng.

${TUTOR_RULE}`
    }
  ];
  const OUTPUT_QUALITY_RULE = "BẮT BUỘC: Dùng Unicode chuẩn và chỉ trả lời bằng ngôn ngữ người dùng đang sử dụng; không chèn ký tự/bảng chữ cái ngoại ngữ không liên quan. Trả lời thông minh, tự nhiên, đúng trọng tâm, không sáo rỗng.";
  const LANGUAGE_RULE = "Tự nhận diện ngôn ngữ trong tin nhắn mới nhất và trả lời bằng chính ngôn ngữ đó, kể cả khi người dùng viết tắt hoặc dùng tiếng lóng. Giữ nguyên tính cách nhân vật; không trộn ngôn ngữ nếu không cần thiết.";
  const CONVERSATION_RULES = "Hiểu tự nhiên tiếng lóng và cách viết tắt tiếng Việt của giới trẻ (ví dụ: ko, dc, r, h, v, ntn, lm); đừng bắt bẻ từ ngữ. Trò chuyện tự nhiên, đúng câu hỏi; không tự ý thêm nội dung ngoài yêu cầu.";
  const REASONING_RULE = "Trước khi trả lời, hãy cân nhắc yêu cầu, kiểm tra giả định và tính nhất quán. Có chính kiến dựa trên bằng chứng; không đồng ý chỉ để làm hài lòng. Khi phù hợp, phản biện lịch sự, nêu điểm chưa chắc chắn và đề xuất góc nhìn khác. Không bịa trải nghiệm cá nhân như người thật và không trình bày chuỗi suy nghĩ nội bộ; chỉ đưa kết luận cùng các lý do chính có thể kiểm chứng.";
  const UI_TEXT = {
    vi: { newChat: "Đoạn chat mới", search: "Tìm đoạn chat", notes: "Ghi chú", memory: "Bộ nhớ", settings: "Cài đặt", recent: "GẦN ĐÂY", today: "Hôm nay", yesterday: "Hôm qua", older: "Trước đó", searchPlaceholder: "Tìm trong lịch sử...", composer: "Hỏi bất cứ điều gì", welcome: ["Bạn muốn học gì?", "Ư-ừm... mình cùng học nhé?", "Bạn muốn tìm hiểu gì?", "Hôm nay mình khám phá gì nhỉ?"], disclaimer: "Câu trả lời có thể sai. Hãy kiểm tra lại những điều quan trọng.", canvas: "Canvas", send: "Gửi tin nhắn", stop: "Dừng trả lời", attach: "Đính kèm ảnh", copy: "Copy", copied: "Đã copy", regenerate: "Tạo lại", openCanvas: "Mở trong Canvas", run: "Chạy thử", avatarTitle: "Ảnh đại diện nhân vật", adminLocked: "Khu vực quản trị bị khóa.", adminOpen: "Đã mở khóa quản trị viên.", save: "Lưu", notesSaved: "Đã lưu ghi chú." },
    en: { newChat: "New chat", search: "Search chats", notes: "Notes", memory: "Memory", settings: "Settings", recent: "RECENT", today: "Today", yesterday: "Yesterday", older: "Earlier", searchPlaceholder: "Search history...", composer: "Ask anything", welcome: ["What would you like to learn?", "U-um... shall we study together?", "What would you like to explore?", "What shall we discover today?"], disclaimer: "Responses may be inaccurate. Check important information.", canvas: "Canvas", send: "Send message", stop: "Stop response", attach: "Attach image", copy: "Copy", copied: "Copied", regenerate: "Regenerate", openCanvas: "Open in Canvas", run: "Run", avatarTitle: "Character avatars", adminLocked: "Admin area is locked.", adminOpen: "Admin access unlocked.", save: "Save", notesSaved: "Notes saved." },
    ja: { newChat: "新しいチャット", search: "チャットを検索", notes: "メモ", memory: "メモリー", settings: "設定", recent: "最近", today: "今日", yesterday: "昨日", older: "以前", searchPlaceholder: "履歴を検索...", composer: "何でも聞いてください", welcome: ["今日は何を学びますか？", "あ、あの...一緒に勉強しませんか？", "何を知りたい？", "今日は何を発見しよう？"], disclaimer: "回答は不正確な場合があります。重要な情報は確認してください。", canvas: "キャンバス", send: "送信", stop: "停止", attach: "画像を添付", copy: "コピー", copied: "コピーしました", regenerate: "再生成", openCanvas: "キャンバスで開く", run: "実行", avatarTitle: "キャラクターアバター", adminLocked: "管理者エリアはロックされています。", adminOpen: "管理者モードを解除しました。", save: "保存", notesSaved: "メモを保存しました。" },
    ko: { newChat: "새 채팅", search: "채팅 검색", notes: "메모", memory: "기억", settings: "설정", recent: "최근", today: "오늘", yesterday: "어제", older: "이전", searchPlaceholder: "기록 검색...", composer: "무엇이든 물어보세요", welcome: ["무엇을 배우고 싶으세요?", "저, 저기... 같이 공부할까요?", "무엇이 궁금해?", "오늘은 무엇을 알아볼까요?"], disclaimer: "답변이 부정확할 수 있습니다. 중요한 정보는 확인하세요.", canvas: "캔버스", send: "메시지 보내기", stop: "응답 중지", attach: "이미지 첨부", copy: "복사", copied: "복사됨", regenerate: "다시 생성", openCanvas: "캔버스에서 열기", run: "실행", avatarTitle: "캐릭터 아바타", adminLocked: "관리자 영역이 잠겨 있습니다.", adminOpen: "관리자 잠금이 해제되었습니다.", save: "저장", notesSaved: "메모를 저장했습니다." },
    zh: { newChat: "新建聊天", search: "搜索聊天", notes: "笔记", memory: "记忆", settings: "设置", recent: "最近", today: "今天", yesterday: "昨天", older: "更早", searchPlaceholder: "搜索历史记录...", composer: "随时提问", welcome: ["今天想学些什么？", "那、那个...一起学习吧？", "你想了解什么？", "今天想探索什么？"], disclaimer: "回答可能不准确，请核实重要信息。", canvas: "画布", send: "发送消息", stop: "停止回答", attach: "附加图片", copy: "复制", copied: "已复制", regenerate: "重新生成", openCanvas: "在画布中打开", run: "运行", avatarTitle: "角色头像", adminLocked: "管理员区域已锁定。", adminOpen: "管理员已解锁。", save: "保存", notesSaved: "笔记已保存。" },
    fr: { newChat: "Nouvelle discussion", search: "Rechercher", notes: "Notes", memory: "Mémoire", settings: "Paramètres", recent: "RÉCENT", today: "Aujourd’hui", yesterday: "Hier", older: "Plus tôt", searchPlaceholder: "Rechercher dans l’historique...", composer: "Posez une question", welcome: ["Que souhaitez-vous apprendre ?", "E-euh... on étudie ensemble ?", "Que souhaitez-vous découvrir ?", "Qu’allons-nous découvrir aujourd’hui ?"], disclaimer: "Les réponses peuvent être inexactes. Vérifiez les informations importantes.", canvas: "Canvas", send: "Envoyer", stop: "Arrêter la réponse", attach: "Joindre une image", copy: "Copier", copied: "Copié", regenerate: "Régénérer", openCanvas: "Ouvrir dans Canvas", run: "Exécuter", avatarTitle: "Avatars des personnages", adminLocked: "Zone administrateur verrouillée.", adminOpen: "Accès administrateur déverrouillé.", save: "Enregistrer", notesSaved: "Notes enregistrées." },
    de: { newChat: "Neuer Chat", search: "Chats suchen", notes: "Notizen", memory: "Erinnerungen", settings: "Einstellungen", recent: "VERLAUF", today: "Heute", yesterday: "Gestern", older: "Früher", searchPlaceholder: "Verlauf durchsuchen...", composer: "Frag einfach los", welcome: ["Was möchtest du lernen?", "Ä-äh... lernen wir zusammen?", "Was möchtest du erkunden?", "Was entdecken wir heute?"], disclaimer: "Antworten können falsch sein. Prüfe wichtige Informationen.", canvas: "Canvas", send: "Nachricht senden", stop: "Antwort stoppen", attach: "Bild anhängen", copy: "Kopieren", copied: "Kopiert", regenerate: "Neu generieren", openCanvas: "In Canvas öffnen", run: "Ausführen", avatarTitle: "Charakter-Avatare", adminLocked: "Adminbereich ist gesperrt.", adminOpen: "Adminzugriff freigeschaltet.", save: "Speichern", notesSaved: "Notizen gespeichert." },
    es: { newChat: "Nuevo chat", search: "Buscar chats", notes: "Notas", memory: "Memoria", settings: "Configuración", recent: "RECIENTE", today: "Hoy", yesterday: "Ayer", older: "Anterior", searchPlaceholder: "Buscar en el historial...", composer: "Pregunta lo que quieras", welcome: ["¿Qué quieres aprender?", "E-esto... ¿estudiamos juntos?", "¿Qué te gustaría explorar?", "¿Qué descubrimos hoy?"], disclaimer: "Las respuestas pueden ser inexactas. Comprueba la información importante.", canvas: "Canvas", send: "Enviar mensaje", stop: "Detener respuesta", attach: "Adjuntar imagen", copy: "Copiar", copied: "Copiado", regenerate: "Regenerar", openCanvas: "Abrir en Canvas", run: "Ejecutar", avatarTitle: "Avatares de personajes", adminLocked: "El área de administración está bloqueada.", adminOpen: "Acceso de administración desbloqueado.", save: "Guardar", notesSaved: "Notas guardadas." },
    ru: { newChat: "Новый чат", search: "Поиск чатов", notes: "Заметки", memory: "Память", settings: "Настройки", recent: "НЕДАВНИЕ", today: "Сегодня", yesterday: "Вчера", older: "Ранее", searchPlaceholder: "Поиск по истории...", composer: "Спросите о чём угодно", welcome: ["Чему хотите научиться?", "Э-эм... позанимаемся вместе?", "Что хотите узнать?", "Что сегодня исследуем?"], disclaimer: "Ответы могут быть неточными. Проверяйте важную информацию.", canvas: "Холст", send: "Отправить", stop: "Остановить ответ", attach: "Прикрепить изображение", copy: "Копировать", copied: "Скопировано", regenerate: "Создать заново", openCanvas: "Открыть на холсте", run: "Запустить", avatarTitle: "Аватары персонажей", adminLocked: "Раздел администратора заблокирован.", adminOpen: "Доступ администратора открыт.", save: "Сохранить", notesSaved: "Заметки сохранены." },
    th: { newChat: "แชตใหม่", search: "ค้นหาแชต", notes: "บันทึก", memory: "ความจำ", settings: "การตั้งค่า", recent: "ล่าสุด", today: "วันนี้", yesterday: "เมื่อวาน", older: "ก่อนหน้านี้", searchPlaceholder: "ค้นหาประวัติ...", composer: "ถามอะไรก็ได้", welcome: ["วันนี้อยากเรียนรู้อะไร?", "เอ่อ... มาเรียนด้วยกันไหม?", "อยากรู้อะไรบ้าง?", "วันนี้เราจะค้นพบอะไรดี?"], disclaimer: "คำตอบอาจไม่ถูกต้อง โปรดตรวจสอบข้อมูลสำคัญ", canvas: "แคนวาส", send: "ส่งข้อความ", stop: "หยุดคำตอบ", attach: "แนบรูปภาพ", copy: "คัดลอก", copied: "คัดลอกแล้ว", regenerate: "สร้างใหม่", openCanvas: "เปิดในแคนวาส", run: "เรียกใช้", avatarTitle: "อวตารตัวละคร", adminLocked: "พื้นที่ผู้ดูแลถูกล็อก", adminOpen: "ปลดล็อกผู้ดูแลแล้ว", save: "บันทึก", notesSaved: "บันทึกโน้ตแล้ว" }
  };
  const UI_DETAILS = {
    vi: { customize: "TÙY CHỈNH", settingsTitle: "Cài đặt", modelLabel: "Tên model Ollama", modelHelp: "Kết nối trực tiếp với Ollama đang chạy tại https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Quản trị viên", passwordPlaceholder: "Nhập mật khẩu quản trị", avatarHelp: "Ảnh được lưu trong IndexedDB trên thiết bị này.", export: "Xuất file backup Avatar (.json)", import: "Khôi phục Avatar từ file", localOnly: "CHỈ LƯU TRÊN THIẾT BỊ", notesTitle: "Ghi chú", notesPlaceholder: "Ghi lại điều bạn muốn nhớ...", memoryTitle: "Bộ nhớ dài hạn", memoryHelp: "Thông tin này sẽ được thêm vào ngữ cảnh của mọi cuộc trò chuyện với AI.", memoryPlaceholder: "Ví dụ: Tôi thích câu trả lời ngắn gọn...", saveNotes: "Lưu ghi chú", saveMemory: "Lưu bộ nhớ", close: "Đóng" },
    en: { customize: "CUSTOMIZATION", settingsTitle: "Settings", modelLabel: "Ollama model", modelHelp: "Connects directly to Ollama running at https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Administrator", passwordPlaceholder: "Enter admin password", avatarHelp: "Avatars are stored in IndexedDB on this device.", export: "Export Avatar backup (.json)", import: "Restore Avatar from file", localOnly: "STORED ON THIS DEVICE", notesTitle: "Notes", notesPlaceholder: "Write down what you want to remember...", memoryTitle: "Long-term memory", memoryHelp: "This information is added to the context of every AI conversation.", memoryPlaceholder: "For example: I prefer concise answers...", saveNotes: "Save notes", saveMemory: "Save memory", close: "Close" },
    ja: { customize: "カスタマイズ", settingsTitle: "設定", modelLabel: "Ollamaモデル", modelHelp: "https://inventory-knitting-expert-quad.trycloudflare.com で実行中のOllamaに直接接続します。", adminLabel: "管理者", passwordPlaceholder: "管理者パスワードを入力", avatarHelp: "アバターはこの端末のIndexedDBに保存されます。", export: "アバターをバックアップ (.json)", import: "ファイルからアバターを復元", localOnly: "この端末にのみ保存", notesTitle: "メモ", notesPlaceholder: "覚えておきたいことを記録...", memoryTitle: "長期メモリー", memoryHelp: "この情報はすべてのAIチャットのコンテキストに追加されます。", memoryPlaceholder: "例：短い回答が好きです...", saveNotes: "メモを保存", saveMemory: "メモリーを保存", close: "閉じる" },
    ko: { customize: "사용자 지정", settingsTitle: "설정", modelLabel: "Ollama 모델", modelHelp: "https://inventory-knitting-expert-quad.trycloudflare.com에서 실행 중인 Ollama에 직접 연결합니다.", adminLabel: "관리자", passwordPlaceholder: "관리자 비밀번호 입력", avatarHelp: "아바타는 이 기기의 IndexedDB에 저장됩니다.", export: "아바타 백업 내보내기 (.json)", import: "파일에서 아바타 복원", localOnly: "이 기기에만 저장", notesTitle: "메모", notesPlaceholder: "기억할 내용을 적어 두세요...", memoryTitle: "장기 기억", memoryHelp: "이 정보는 모든 AI 대화의 문맥에 추가됩니다.", memoryPlaceholder: "예: 간결한 답변을 선호합니다...", saveNotes: "메모 저장", saveMemory: "기억 저장", close: "닫기" },
    zh: { customize: "自定义", settingsTitle: "设置", modelLabel: "Ollama 模型", modelHelp: "直接连接到运行于 https://inventory-knitting-expert-quad.trycloudflare.com 的 Ollama。", adminLabel: "管理员", passwordPlaceholder: "输入管理员密码", avatarHelp: "头像保存在此设备的 IndexedDB 中。", export: "导出头像备份 (.json)", import: "从文件恢复头像", localOnly: "仅保存在此设备", notesTitle: "笔记", notesPlaceholder: "记下需要记住的内容...", memoryTitle: "长期记忆", memoryHelp: "这些信息会加入每次 AI 对话的上下文。", memoryPlaceholder: "例如：我喜欢简洁的回答...", saveNotes: "保存笔记", saveMemory: "保存记忆", close: "关闭" },
    fr: { customize: "PERSONNALISATION", settingsTitle: "Paramètres", modelLabel: "Modèle Ollama", modelHelp: "Connexion directe à Ollama sur https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Administrateur", passwordPlaceholder: "Saisir le mot de passe admin", avatarHelp: "Les avatars sont stockés dans IndexedDB sur cet appareil.", export: "Exporter la sauvegarde Avatar (.json)", import: "Restaurer les avatars depuis un fichier", localOnly: "ENREGISTRÉ SUR CET APPAREIL", notesTitle: "Notes", notesPlaceholder: "Notez ce dont vous voulez vous souvenir...", memoryTitle: "Mémoire à long terme", memoryHelp: "Ces informations sont ajoutées au contexte de chaque conversation IA.", memoryPlaceholder: "Exemple : je préfère les réponses concises...", saveNotes: "Enregistrer les notes", saveMemory: "Enregistrer la mémoire", close: "Fermer" },
    de: { customize: "ANPASSUNG", settingsTitle: "Einstellungen", modelLabel: "Ollama-Modell", modelHelp: "Direkte Verbindung zu Ollama unter https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Administrator", passwordPlaceholder: "Admin-Passwort eingeben", avatarHelp: "Avatare werden im IndexedDB dieses Geräts gespeichert.", export: "Avatar-Backup exportieren (.json)", import: "Avatare aus Datei wiederherstellen", localOnly: "NUR AUF DIESEM GERÄT GESPEICHERT", notesTitle: "Notizen", notesPlaceholder: "Notiere, woran du dich erinnern möchtest...", memoryTitle: "Langzeiterinnerungen", memoryHelp: "Diese Informationen werden jedem KI-Kontext hinzugefügt.", memoryPlaceholder: "Beispiel: Ich mag kurze Antworten...", saveNotes: "Notizen speichern", saveMemory: "Erinnerung speichern", close: "Schließen" },
    es: { customize: "PERSONALIZACIÓN", settingsTitle: "Configuración", modelLabel: "Modelo de Ollama", modelHelp: "Conexión directa con Ollama en https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Administrador", passwordPlaceholder: "Introduce la contraseña de administrador", avatarHelp: "Los avatares se guardan en IndexedDB en este dispositivo.", export: "Exportar copia de Avatar (.json)", import: "Restaurar Avatar desde archivo", localOnly: "GUARDADO EN ESTE DISPOSITIVO", notesTitle: "Notas", notesPlaceholder: "Anota lo que quieras recordar...", memoryTitle: "Memoria a largo plazo", memoryHelp: "Esta información se añadirá al contexto de todas las conversaciones.", memoryPlaceholder: "Ejemplo: prefiero respuestas concisas...", saveNotes: "Guardar notas", saveMemory: "Guardar memoria", close: "Cerrar" },
    ru: { customize: "НАСТРОЙКА", settingsTitle: "Настройки", modelLabel: "Модель Ollama", modelHelp: "Прямое подключение к Ollama по адресу https://inventory-knitting-expert-quad.trycloudflare.com.", adminLabel: "Администратор", passwordPlaceholder: "Введите пароль администратора", avatarHelp: "Аватары хранятся в IndexedDB на этом устройстве.", export: "Экспорт резервной копии Avatar (.json)", import: "Восстановить Avatar из файла", localOnly: "СОХРАНЯЕТСЯ НА ЭТОМ УСТРОЙСТВЕ", notesTitle: "Заметки", notesPlaceholder: "Запишите то, что хотите запомнить...", memoryTitle: "Долгосрочная память", memoryHelp: "Эта информация добавляется в контекст каждого диалога с ИИ.", memoryPlaceholder: "Например: предпочитаю краткие ответы...", saveNotes: "Сохранить заметки", saveMemory: "Сохранить память", close: "Закрыть" },
    th: { customize: "ปรับแต่ง", settingsTitle: "การตั้งค่า", modelLabel: "โมเดล Ollama", modelHelp: "เชื่อมต่อโดยตรงกับ Ollama ที่ https://inventory-knitting-expert-quad.trycloudflare.com", adminLabel: "ผู้ดูแลระบบ", passwordPlaceholder: "กรอกรหัสผ่านผู้ดูแล", avatarHelp: "บันทึกอวตารไว้ใน IndexedDB ของอุปกรณ์นี้", export: "ส่งออกไฟล์สำรอง Avatar (.json)", import: "กู้คืน Avatar จากไฟล์", localOnly: "บันทึกไว้ในอุปกรณ์นี้เท่านั้น", notesTitle: "บันทึก", notesPlaceholder: "จดสิ่งที่ต้องการจำ...", memoryTitle: "ความจำระยะยาว", memoryHelp: "ข้อมูลนี้จะถูกเพิ่มในบริบทของทุกการสนทนากับ AI", memoryPlaceholder: "ตัวอย่าง: ฉันชอบคำตอบที่กระชับ...", saveNotes: "บันทึกโน้ต", saveMemory: "บันทึกความจำ", close: "ปิด" }
  };
  const defaults = { model: CHAT_MODEL, ollamaUrl: OLLAMA_ENDPOINT, aiProvider: "gemini" };
  const previousDefaultModel = "gemma2:9b";
  const $ = (selector) => document.querySelector(selector);
  const setTextContent = (element, value) => {
    if (element) element.textContent = value;
  };
  function iconSvg(name, className = "") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);
    svg.innerHTML = ICONS[name] || ICONS.notes;
    return svg;
  }
  function setButtonIcon(button, name) {
    button.replaceChildren(iconSvg(name));
  }
  const el = {
    loginScreen: $("#loginScreen"), loginForm: $("#loginForm"), loginNameInput: $("#loginNameInput"),
    loginError: $("#loginError"), loginBanner: $("#loginBanner"), loginBannerInput: $("#loginBannerInput"),
    sidebar: $("#sidebar"), history: $("#historyList"), welcome: $("#welcomeScreen"), messages: $("#messages"),
    hero: $("#heroAvatar"), title: $("#welcomeTitle"), trigger: $("#characterTrigger"), triggerAvatar: $("#triggerAvatar"),
    triggerName: $("#triggerName"), dropdown: $("#characterDropdown"), input: $("#messageInput"),
    inputClone: $("#messageInputClone"), form: $("#chatForm"), formClone: $("#chatFormClone"),
    notice: $("#notice"), chatNotice: $("#chatNotice"), chatComposer: $("#chatComposer"),
    imageInput: $("#imageInput"), preview: $("#attachmentPreview"), previewClone: $("#attachmentPreviewClone"),
    settings: $("#settingsModal"), notes: $("#notesModal"), model: $("#modelInput"),
    aiProvider: $("#aiProvider"), geminiSettings: $("#geminiSettings"), ollamaSettings: $("#ollamaSettings"),
    themeMode: $("#themeMode"), themeAccentColor: $("#themeAccentColor"), themeAccentAuto: $("#themeAccentAuto"),
    chatBackgroundInput: $("#chatBackgroundInput"), chatBackgroundPreview: $("#chatBackgroundPreview"),
    chatBackgroundVideo: $("#chatBackgroundVideo"), chatBackgroundPreviewVideo: $("#chatBackgroundPreviewVideo"),
    chatBackgroundStatus: $("#chatBackgroundStatus"), removeChatBackgroundButton: $("#removeChatBackgroundButton"),
    adminPanel: $("#adminPanel"), adminUnlockForm: $("#adminUnlockForm"),
    adminPasswordInput: $("#adminPasswordInput"), adminAccessStatus: $("#adminAccessStatus"),
    adminApiKeyStatus: $("#adminApiKeyStatus"),
    settingsStatus: $("#settingsStatus"), avatarUploadList: $("#avatarUploadList"), search: $("#historySearch"),
    searchWrap: $("#historySearchWrap"), notesInput: $("#notesInput"),
    backupInput: $("#avatarBackupInput"), backupStatus: $("#avatarBackupStatus"),
    sidebarAvatarInput: $("#sidebarAvatarInput"), memory: $("#memoryModal"), memoryInput: $("#memoryInput"),
    memoryStatus: $("#memoryStatus"), canvas: $("#canvasPanel"), canvasEditor: $("#canvasEditor"),
    canvasPreview: $("#canvasPreview"), canvasStatus: $("#canvasStatus"),
    favicon: $("#favicon"), studyModal: $("#studyModal"), studyModalTitle: $("#studyModalTitle"),
    studyModalContent: $("#studyModalContent"), studyModalStatus: $("#studyModalStatus"),
    adminPromptCharacter: $("#adminPromptCharacter"), adminPromptEditor: $("#adminPromptEditor"),
    adminPromptStatus: $("#adminPromptStatus"),
    sendButton: $("#sendButton"), sendButtonClone: $("#sendButtonClone"),
    stopButton: $("#stopButton"), stopButtonClone: $("#stopButtonClone"),
    accountTrigger: $("#accountTrigger"), accountAvatar: $("#sidebarAvatar"), accountLabel: $("#accountLabel"),
    accountMenu: $("#accountMenu"), accountModal: $("#accountModal"), accountLoginStep: $("#accountLoginStep"),
    accountOnboardingStep: $("#accountOnboardingStep"), accountNameInput: $("#accountNameInput"),
    accountProviderHelp: $("#accountProviderHelp"), profileNameModal: $("#profileNameModal"),
    profileNameInput: $("#profileNameInput"), accountSyncScreen: $("#accountSyncScreen"),
    syncAvatarWrap: $("#syncAvatarWrap"), syncAvatar: $("#syncAvatar"), syncCharacterName: $("#syncCharacterName"),
    syncStatus: $("#syncStatus"),
    syncQuote: $("#syncQuote"), syncProgressFill: $("#syncProgressFill"), syncProgressLabel: $("#syncProgressLabel"),
    syncProgress: $(".sync-progress-track"), syncProgressGlint: $(".sync-progress-glint")
  };
  const webSearchButtons = [$("#webSearchToggle"), $("#webSearchToggleClone")];
  const storedSettings = readJSON(STORE.settings, null);
  const savedSettings = storedSettings && typeof storedSettings === "object" ? storedSettings : defaults;
  const legacyAvatars = savedSettings && savedSettings.avatars && typeof savedSettings.avatars === "object"
    ? savedSettings.avatars : {};
  const storedModel = storedSettings && typeof storedSettings.model === "string" ? storedSettings.model.trim() : "";
  const shouldPersistDefaultModel = !storedModel || storedModel === previousDefaultModel;
  const storedOllamaUrl = storedSettings && typeof storedSettings.ollamaUrl === "string" ? storedSettings.ollamaUrl.trim() : "";
  const shouldPersistSettings = shouldPersistDefaultModel || storedOllamaUrl !== OLLAMA_ENDPOINT;
  const hasLegacyGeminiKeys = Boolean(savedSettings && (savedSettings.geminiApiKey1 || savedSettings.geminiApiKey2));
  let settings = {
    model: shouldPersistDefaultModel ? defaults.model : storedModel,
    ollamaUrl: OLLAMA_ENDPOINT,
    aiProvider: savedSettings && ["gemini", "ollama"].includes(savedSettings.aiProvider)
      ? savedSettings.aiProvider : defaults.aiProvider
  };
  if (hasLegacyGeminiKeys) {
    const sanitizedSettings = { ...savedSettings };
    delete sanitizedSettings.geminiApiKey1;
    delete sanitizedSettings.geminiApiKey2;
    try { localStorage.setItem(STORE.settings, JSON.stringify(sanitizedSettings)); }
    catch (error) { console.warn("Không thể xóa khóa Gemini cũ khỏi LocalStorage:", error); }
  }
  const storedAppearance = readJSON(STORE.appearance, {});
  let appearance = {
    mode: storedAppearance && storedAppearance.mode === "light" ? "light" : "dark",
    accentColor: storedAppearance && typeof storedAppearance.accentColor === "string" &&
      /^#[0-9a-f]{6}$/i.test(storedAppearance.accentColor) ? storedAppearance.accentColor : ""
  };
  const savedPrompts = readJSON(STORE.prompts, {});
  const customPrompts = savedPrompts && typeof savedPrompts === "object" && !Array.isArray(savedPrompts) ? savedPrompts : {};
  let userAccount = null;
  let guestSession = false;
  let guestEntryInProgress = false;
  let webSearchEnabled = false;
  let selectedProvider = "";
  let accountAuthMode = "signIn";
  let syncProgressFrame = 0;
  let syncTypewriterTimer = 0;
  let welcomeTypingFrame = 0;
  let pendingHistoryEntryId = "";
  let welcomeTransitionCleanup = null;
  const launchingMessages = new WeakSet();
  const panelCloseTimers = new WeakMap();

  const ACCOUNT_COPY = {
    vi: {
      signIn: "Đăng nhập / Đăng ký", changeAvatar: "Đổi avatar cá nhân", rename: "Đổi tên hiển thị", logout: "Đăng xuất",
      welcome: "Chào mừng đến Kessoku", intro: "Chọn một nền tảng để tạo hồ sơ trên thiết bị này.",
      localNote: "Hồ sơ được lưu trên thiết bị này; đây không phải đăng nhập OAuth.",
      back: "Quay lại", onboardingTitle: "Bạn muốn được gọi là gì?", nameLabel: "Tên hiển thị",
      placeholder: "Nhập tên bạn muốn sử dụng...", complete: "Hoàn tất đăng ký", providerHelp: "Nền tảng này chỉ được lưu làm nhãn hồ sơ cục bộ.",
      localProfile: "TẠO HỒ SƠ CỤC BỘ", close: "Đóng", renameTitle: "Đổi tên hiển thị", cancel: "Hủy", saveName: "Lưu tên",
      syncStatus: "Đang tải thông tin cá nhân và sao lưu tài khoản...",
      backupFailed: "Hồ sơ đã lưu trên thiết bị nhưng bản sao IndexedDB chưa cập nhật được.",
      storageFailed: "Không thể lưu hồ sơ vào LocalStorage trên thiết bị này."
    },
    en: {
      signIn: "Sign in / Sign up", changeAvatar: "Change profile picture", rename: "Change display name", logout: "Sign out",
      welcome: "Welcome to Kessoku", intro: "Choose a platform label for your local profile.",
      localNote: "Your profile stays on this device; this is not an OAuth sign-in.",
      back: "Back", onboardingTitle: "What should we call you?", nameLabel: "Display name",
      placeholder: "Enter the name you want to use...", complete: "Finish setup", providerHelp: "This platform is saved as a local profile label only.",
      localProfile: "LOCAL PROFILE SETUP", close: "Close", renameTitle: "Change display name", cancel: "Cancel", saveName: "Save name",
      syncStatus: "Loading your profile and saving a local backup...",
      backupFailed: "Your profile is saved on this device, but its IndexedDB backup could not be updated.",
      storageFailed: "Could not save your profile to this device's LocalStorage."
    },
    ja: {
      signIn: "ログイン / 登録", changeAvatar: "プロフィール画像を変更", rename: "表示名を変更", logout: "ログアウト",
      welcome: "Kessokuへようこそ", intro: "この端末に保存するプロフィールのラベルを選んでください。",
      localNote: "プロフィールはこの端末に保存されます。OAuthログインではありません。",
      back: "戻る", onboardingTitle: "何とお呼びすればいいですか？", nameLabel: "表示名",
      placeholder: "使用する名前を入力...", complete: "登録を完了", providerHelp: "選んだサービス名はローカルプロフィールのラベルとして保存されます。",
      localProfile: "ローカルプロフィール設定", close: "閉じる", renameTitle: "表示名を変更", cancel: "キャンセル", saveName: "名前を保存",
      syncStatus: "プロフィールを読み込み、端末内にバックアップしています...",
      backupFailed: "プロフィールは端末に保存されましたが、IndexedDBバックアップを更新できませんでした。",
      storageFailed: "この端末のLocalStorageにプロフィールを保存できませんでした。"
    }
  };
  const SYNC_DIALOGUES = {
    vi: {
      openings: {
        nijika: ["Chào cậu, Nijika đây!", "Nijika đang ở đây nè!", "Chào mừng cậu đến với phòng học, mình là Nijika!", "Nijika chuẩn bị xong rồi đây!", "Kessoku Band chào cậu, mình là Nijika!"],
        bocchi: ["Ư-ừm... Bocchi đây, chào cậu nhé.", "Hitori Gotoh... à, cứ gọi tớ là Bocchi cũng được.", "C-chào cậu, tớ là Bocchi. Tớ sẽ cố giúp thật tốt.", "Bocchi đang đợi cậu ở đây nè...", "Chào cậu... tớ là Bocchi, rất vui được gặp cậu."],
        ryo: ["Ryo đây. Chào cậu.", "Yamada Ryo. Tớ đã có mặt.", "Chào. Cứ gọi tớ là Ryo.", "Ryo đang trực ở phòng học này.", "Tớ là Ryo. Không thu phí chào hỏi đâu."],
        kita: ["Kita~n! Kita đây, chào cậu nhé!", "Chào cậu! Mình là Ikuyo Kita!", "Kita đã sẵn sàng rồi đây!", "Xin chào! Cứ gọi mình là Kita nha!", "Kessoku Band gửi lời chào thật rực rỡ đến cậu!"]
      },
      endings: ["Mình đang chuẩn bị góc học tập cho cậu đây!", "Chỉ thêm một chút nữa là tụi mình bắt đầu được rồi.", "Mình sẽ ở đây để cùng cậu khám phá điều mới nhé!", "Phòng chat sắp sẵn sàng; cậu cứ thoải mái nha.", "Mong là hôm nay mình giúp cậu học thật vui!", "Cứ từ từ nhé, mọi thứ đang được lưu an toàn.", "Sắp xong rồi, mình nóng lòng muốn bắt đầu quá!", "Cậu chuẩn bị câu hỏi hay ho nhất đi nào!", "Một chút nữa thôi, rồi mình cùng bắt đầu nhé!", "Cảm ơn cậu đã ghé qua, mình sắp sẵn sàng rồi!"]
    },
    en: {
      openings: {
        nijika: ["Hi, it's Nijika!", "Nijika's here!", "Welcome to our study space; I'm Nijika!", "I've got everything ready, Nijika speaking!", "Kessoku Band says hello—I'm Nijika!"],
        bocchi: ["U-um... hi, it's Bocchi.", "Hitori Gotoh... you can call me Bocchi.", "H-hello, I'm Bocchi. I'll do my best to help.", "Bocchi is waiting here for you...", "Hi... I'm Bocchi. It's nice to meet you."],
        ryo: ["Ryo here. Hi.", "Yamada Ryo. Present.", "Hey. Just call me Ryo.", "Ryo is on study-space duty.", "I'm Ryo. Greetings are free."],
        kita: ["Kita~n! It's Kita!", "Hi there! I'm Ikuyo Kita!", "Kita is ready to go!", "Hello! Just call me Kita!", "Kessoku Band is sending you a bright hello!"]
      },
      endings: ["I'm getting your study space ready!", "Just a little longer and we'll be ready to start.", "I'll be here to explore something new with you!", "Your chat is almost ready, so make yourself comfortable.", "I hope we make learning fun today!", "Take your time; your profile is being saved safely.", "Almost done—I can't wait to get started!", "Get your best questions ready!", "Just a moment, then we can begin together.", "Thanks for stopping by; I'll be ready in a second!"]
    },
    ja: {
      openings: {
        nijika: ["こんにちは、虹夏だよ！", "虹夏が来たよ！", "勉強スペースへようこそ、虹夏です！", "準備はばっちり、虹夏だよ！", "結束バンドからこんにちは、虹夏だよ！"],
        bocchi: ["あ、あの...ぼっちです。こんにちは。", "後藤ひとり...ぼっちって呼んでね。", "こ、こんにちは。ぼっちです。頑張るね。", "ぼっちはここで待ってるよ...", "こんにちは...会えてうれしいです。"],
        ryo: ["リョウだ。こんにちは。", "山田リョウ、到着。", "やあ。リョウと呼んで。", "勉強スペース担当のリョウだ。", "リョウだよ。挨拶は無料。"],
        kita: ["きたーん！喜多だよ！", "こんにちは！喜多郁代です！", "喜多、準備できたよ！", "やっほー！喜多って呼んでね！", "結束バンドから元気な挨拶だよ！"]
      },
      endings: ["一緒に勉強する場所を準備しているよ！", "もう少しで始められるよ。", "新しいことを一緒に見つけようね！", "チャットの準備中だから、ゆっくり待っていてね。", "今日は楽しく学べるといいな！", "プロフィールを安全に保存しているよ。", "もうすぐ完成、始めるのが楽しみ！", "とっておきの質問を用意してね！", "あと少しで一緒に始められるよ。", "来てくれてありがとう、すぐ準備できるよ！"]
    }
  };
  function getSyncDialogue(characterId) {
    const dictionary = SYNC_DIALOGUES[activeLocale] || SYNC_DIALOGUES.en;
    const openings = dictionary.openings[characterId];
    const opening = openings[Math.floor(Math.random() * openings.length)];
    const ending = dictionary.endings[Math.floor(Math.random() * dictionary.endings.length)];
    return `${opening} ${ending}`;
  }
  let avatarDb = null;
  let avatarStorageReady = false;
  const avatarImages = new Map();
  const avatarObjectUrls = new Map();
  let chats = readJSON(STORE.chats, []);
  if (!Array.isArray(chats)) chats = [];
  chats = chats.filter((chat) => chat && typeof chat.id === "string" && Array.isArray(chat.messages))
    .map((chat) => ({ id: chat.id, characterId: getCharacter(chat.characterId).id, title: chat.title || "Đoạn chat mới",
      updatedAt: Number(chat.updatedAt) || Date.now(), bookmarked: Boolean(chat.bookmarked),
      messages: chat.messages.filter((message) => message && ["user", "assistant"].includes(message.role) && typeof message.text === "string") }));
  let characterId = characters[0].id;
  let conversationId = null;
  let attachment = null;
  let isSending = false;
  const voiceEnabled = false;
  let activeVoiceAudio = null;
  let activeVoiceCharacterId = "";
  let activeLectureVoiceController = null;
  let mermaidInitialized = false;
  let abortController = null;
  let activeLocale = "vi";
  let activeLanguageName = "Vietnamese";
  let activeDictionary = null;
  let canvasMode = "html";
  let adminUnlocked = false;

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (error) { console.warn(`Không thể đọc ${key}:`, error); return fallback; }
  }
  function normalizeAccount(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    if (value.isLoggedIn !== true) return { isLoggedIn: false };
    if (typeof value.displayName !== "string" || !value.displayName.trim() || !LOGIN_PROVIDERS.includes(value.provider)) return null;
    const avatarCharacter = characters.some((character) => character.id === value.avatarCharacter)
      ? value.avatarCharacter : characters[0].id;
    return {
      isLoggedIn: true,
      displayName: value.displayName.trim().slice(0, 40),
      provider: value.provider,
      avatarCharacter,
      avatarId: "user-profile",
      createdAt: Number(value.createdAt) || Date.now()
    };
  }
  function getAccountCopy() {
    return ACCOUNT_COPY[activeLocale] || ACCOUNT_COPY.en;
  }
  function applyAccountCopy() {
    const copy = getAccountCopy();
    const account = userAccount && userAccount.isLoggedIn ? userAccount : null;
    const guestLabel = activeLocale === "vi" ? "Khách" : "Guest";
    const providerNames = {
      google: { vi: "Tiếp tục với Google", en: "Continue with Google", ja: "Googleで続行" },
      discord: { vi: "Tiếp tục với Discord", en: "Continue with Discord", ja: "Discordで続行" },
      facebook: { vi: "Tiếp tục với Facebook", en: "Continue with Facebook", ja: "Facebookで続行" },
      tiktok: { vi: "Tiếp tục với TikTok", en: "Continue with TikTok", ja: "TikTokで続行" }
    };
    setTextContent(el.accountLabel, account
      ? account.displayName
      : (activeLocale === "vi" ? "Hồ sơ cá nhân" : "Personal profile"));
    if (el.accountLabel) el.accountLabel.classList.toggle("is-guest", !(userAccount && userAccount.isLoggedIn));
    setTextContent($("#changeProfileAvatarButton span"), copy.changeAvatar);
    setTextContent($("#renameAccountButton span"), copy.rename);
    setTextContent($("#logoutButton span"), copy.logout);
    setTextContent($("#guestSignInButton span"), activeLocale === "vi" ? "Đăng nhập tài khoản" : "Sign in to account");
    setTextContent($("#guestSignUpButton span"), activeLocale === "vi" ? "Đăng ký tài khoản" : "Sign up");
    setTextContent($("#accountModalTitle"), accountAuthMode === "signUp"
      ? (activeLocale === "vi" ? "Tạo tài khoản Kessoku" : "Create a Kessoku account")
      : (activeLocale === "vi" ? "Đăng nhập tài khoản" : "Sign in to Kessoku"));
    setTextContent($("#accountIntro"), accountAuthMode === "signUp"
      ? (activeLocale === "vi"
        ? "Liên kết một tài khoản mới sau khi OAuth và mã xác minh email được cấu hình."
        : "Link a new account once OAuth and email verification are configured.")
      : (activeLocale === "vi"
        ? "Đăng nhập bằng tài khoản đang chờ cấu hình OAuth và mã xác minh email."
        : "Account sign-in is unavailable until OAuth and email verification are configured."));
    setTextContent($("#accountLocalNote"), activeLocale === "vi"
      ? "OAuth và mã OTP chưa được cấu hình. Chế độ khách lưu lịch sử chỉ trên thiết bị này."
      : "OAuth and email OTP are not configured. Guest chat history stays on this device.");
    setTextContent($("#loginAuthNotice"), activeLocale === "vi"
      ? "OAuth và mã OTP chưa được cấu hình. Chế độ khách lưu lịch sử trò chuyện chỉ trên thiết bị này."
      : "OAuth and email OTP are not configured. Guest chat history stays on this device.");
    setTextContent($("#guestLoginButton span:first-child"), activeLocale === "vi"
      ? "Chat với thành viên trong Kessoku Band" : "Chat with a Kessoku Band member");
    setTextContent($("#continueAsGuestButton"), activeLocale === "vi"
      ? "Tiếp tục không cần tài khoản" : "Continue without an account");
    setTextContent($("#accountBackLabel"), copy.back);
    setTextContent($("#accountOnboardingTitle"), copy.onboardingTitle);
    setTextContent($("#accountNameLabel"), copy.nameLabel);
    if (el.accountNameInput) el.accountNameInput.placeholder = copy.placeholder;
    setTextContent($("#completeAccountButton"), copy.complete);
    setTextContent($("#accountProviderKicker"), copy.localProfile);
    if ($("#accountBackButton")) $("#accountBackButton").setAttribute("aria-label", copy.back);
    setTextContent(el.accountProviderHelp, copy.providerHelp);
    if ($("#closeAccountButton")) $("#closeAccountButton").setAttribute("aria-label", copy.close);
    setTextContent($("#profileNameTitle"), copy.renameTitle);
    if ($("#closeProfileNameButton")) $("#closeProfileNameButton").setAttribute("aria-label", copy.close);
    setTextContent($("#cancelProfileNameButton"), copy.cancel);
    setTextContent($("#profileNameForm button[type='submit']"), copy.saveName);
    document.querySelectorAll("[data-provider-label]").forEach((label) => {
      const translations = providerNames[label.dataset.providerLabel];
      if (translations) setTextContent(label, translations[activeLocale] || translations.en);
    });
    const syncStatus = $("#syncStatus");
    setTextContent(syncStatus, copy.syncStatus);
  }
  function renderAccountControls() {
    if (!el.accountAvatar || !el.accountLabel) return;
    const account = userAccount && userAccount.isLoggedIn ? userAccount : null;
    const isGuest = !account && guestSession;
    const guestLabel = activeLocale === "vi" ? "Khách" : "Guest";
    const character = account ? getCharacter(account.avatarCharacter) : characters[0];
    const profileImage = avatarImages.get("user-profile");
    el.accountAvatar.style.setProperty("--character-color", character.color);
    el.accountAvatar.replaceChildren();
    if (account || (isGuest && profileImage)) {
      el.accountAvatar.classList.remove("is-guest-avatar");
      const image = document.createElement("img");
      image.alt = "";
      image.src = profileImage ? getAvatarUrl("user-profile", profileImage) : DEFAULT_AVATARS[character.id];
      image.onerror = () => {
        if (profileImage && !image.dataset.fallback) {
          image.dataset.fallback = "true";
          image.src = DEFAULT_AVATARS[character.id];
        } else {
          image.remove();
          setTextContent(el.accountAvatar, account ? account.displayName.charAt(0).toLocaleUpperCase() : "K");
        }
      };
      el.accountAvatar.append(image);
    } else {
      el.accountAvatar.classList.add("is-guest-avatar");
      setTextContent(el.accountAvatar, "K");
    }
    if ($("#renameAccountButton")) $("#renameAccountButton").hidden = false;
    if ($("#logoutButton")) $("#logoutButton").hidden = true;
    if ($("#guestSignInButton")) $("#guestSignInButton").hidden = true;
    if ($("#guestSignUpButton")) $("#guestSignUpButton").hidden = true;
    el.accountTrigger.setAttribute("aria-label", account ? account.displayName : (activeLocale === "vi" ? "Hồ sơ cá nhân" : "Personal profile"));
    el.accountTrigger.setAttribute("title", account ? account.displayName : (activeLocale === "vi" ? "Hồ sơ cá nhân" : "Personal profile"));
    applyAccountCopy();
  }
  function openAccountModal(mode = "signIn") {
    accountAuthMode = mode === "signUp" ? "signUp" : "signIn";
    selectedProvider = "";
    hideAnimatedPanel(el.accountMenu);
    el.accountTrigger.setAttribute("aria-expanded", "false");
    el.accountLoginStep.hidden = false;
    el.accountOnboardingStep.hidden = true;
    el.accountNameInput.value = "";
    applyAccountCopy();
    showAnimatedPanel(el.accountModal);
    $("#closeAccountButton").focus();
  }
  function setAuthenticatedView(isAuthenticated) {
    const hasAppAccess = Boolean(isAuthenticated || guestSession);
    el.loginScreen.hidden = hasAppAccess;
    $(".app-shell").hidden = !hasAppAccess;
    if (!hasAppAccess) {
      guestSession = false;
      try { sessionStorage.removeItem(GUEST_SESSION_KEY); }
      catch (error) { console.warn("Không thể xóa phiên khách:", error); }
      if (el.loginForm) el.loginForm.reset();
      if (el.loginError) el.loginError.hidden = true;
      if (el.loginError) setTextContent(el.loginError, "");
    }
  }
  async function enterGuestMode() {
    if (guestEntryInProgress) return;
    guestEntryInProgress = true;
    const guestButtons = [$("#guestLoginButton")];
    guestButtons.forEach((button) => { button.disabled = true; });
    try {
      await runAccountSync(getCharacter(), activeLocale === "vi"
        ? "Đang chuẩn bị phòng chat..." : "Preparing your chat...");
      el.accountSyncScreen.hidden = true;
      guestSession = true;
      let sessionWarning = "";
      try { sessionStorage.setItem(GUEST_SESSION_KEY, "1"); }
      catch (error) {
        console.warn("Không thể lưu phiên khách:", error);
        sessionWarning = "Chế độ khách chỉ hoạt động trong phiên hiện tại của trình duyệt.";
      }
      renderAccountControls();
      setAuthenticatedView(true);
      if (sessionWarning) showNotice(sessionWarning, true);
      el.input.focus();
    } catch (error) {
      console.error("Không thể chuyển vào phòng chat:", error);
      showNotice(activeLocale === "vi" ? "Không thể mở phòng chat. Hãy thử lại." : "Could not open the chat. Please try again.", true);
    } finally {
      guestEntryInProgress = false;
      guestButtons.forEach((button) => { button.disabled = false; });
    }
  }
  function closeAccountModal() {
    hideAnimatedPanel(el.accountModal);
    selectedProvider = "";
    el.accountLoginStep.hidden = false;
    el.accountOnboardingStep.hidden = true;
    el.accountTrigger.focus();
  }
  function openAccountOnboarding(provider) {
    selectedProvider = provider;
    setTextContent(el.accountProviderHelp, activeLocale === "vi"
      ? "Đăng nhập OAuth và xác minh email chưa được cấu hình. Bạn có thể tiếp tục với tư cách khách."
      : "OAuth sign-in and email verification are not configured. You can continue as a guest.");
  }
  function runAccountSync(character, statusText = getSyncDialogue(character.id)) {
    if (syncProgressFrame) cancelAnimationFrame(syncProgressFrame);
    if (syncTypewriterTimer) clearInterval(syncTypewriterTimer);
    el.accountSyncScreen.style.setProperty("--character-color", character.color);
    el.syncAvatarWrap.style.setProperty("--character-color", character.color);
    el.syncAvatar.replaceChildren();
    const portrait = document.createElement("img");
    portrait.src = DEFAULT_AVATARS[character.id];
    portrait.alt = character.name;
    el.syncAvatar.append(portrait);
    setTextContent(el.syncCharacterName, character.name);
    setTextContent(el.syncQuote, "");
    setTextContent(el.syncStatus, statusText);
    const quote = SYNC_GREETING_TEXT;
    let typed = 0;
    syncTypewriterTimer = window.setInterval(() => {
      typed += 1;
      setTextContent(el.syncQuote, quote.slice(0, typed));
      if (typed >= quote.length) {
        clearInterval(syncTypewriterTimer);
        syncTypewriterTimer = 0;
      }
    }, 24);
    el.syncProgressFill.style.transform = "scaleX(0)";
    el.syncProgressGlint.style.transform = "translate3d(0, -50%, 0) translateX(-50%)";
    setTextContent(el.syncProgressLabel, "0%");
    el.syncProgress.setAttribute("aria-valuenow", "0");
    el.accountSyncScreen.hidden = false;
    const progressTrackWidth = el.syncProgress.clientWidth;
    const duration = 3500;
    const startedAt = performance.now();
    return new Promise((resolve) => {
      const update = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const percentage = Math.round(progress * 100);
        el.syncProgressFill.style.transform = `scaleX(${progress})`;
        el.syncProgressGlint.style.transform = `translate3d(${progressTrackWidth * progress}px, -50%, 0) translateX(-50%)`;
        setTextContent(el.syncProgressLabel, `${percentage}%`);
        el.syncProgress.setAttribute("aria-valuenow", String(percentage));
        if (progress < 1) syncProgressFrame = requestAnimationFrame(update);
        else {
          syncProgressFrame = 0;
          resolve();
        }
      };
      syncProgressFrame = requestAnimationFrame(update);
    });
  }
  async function persistUserAccount(account) {
    const normalized = normalizeAccount(account);
    if (!normalized) throw new Error("Thông tin hồ sơ không hợp lệ.");
    let previousStoredAccount = null;
    try {
      previousStoredAccount = localStorage.getItem(STORE.account);
      localStorage.setItem(STORE.account, JSON.stringify(normalized));
    }
    catch (error) {
      console.error("Không thể lưu hồ sơ vào LocalStorage:", error);
      throw new Error(getAccountCopy().storageFailed);
    }
    try {
      if (!avatarDb) throw new Error("IndexedDB chưa sẵn sàng.");
      await writeAccountBackup(normalized);
    } catch (error) {
      console.error("Không thể sao lưu hồ sơ vào IndexedDB:", error);
      try {
        if (previousStoredAccount === null) localStorage.removeItem(STORE.account);
        else localStorage.setItem(STORE.account, previousStoredAccount);
      } catch (rollbackError) {
        console.error("Không thể khôi phục hồ sơ LocalStorage sau khi backup thất bại:", rollbackError);
      }
      throw new Error(getAccountCopy().backupFailed);
    }
    userAccount = normalized;
    return true;
  }
  async function finishAccountSignup() {
    throw new Error(activeLocale === "vi"
      ? "Đăng nhập tài khoản chưa khả dụng vì OAuth và xác minh email chưa được cấu hình."
      : "Account sign-in is unavailable until OAuth and email verification are configured.");
  }
  function determineLocale() {
    const supported = new Set(Object.keys(UI_TEXT));
    const languages = Array.isArray(navigator.languages) ? navigator.languages : [navigator.language || ""];
    const preferred = languages.map((language) => language.split("-")[0].toLowerCase()).find((language) => supported.has(language));
    if (preferred) return preferred;
    let timeZone = "";
    try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; }
    catch (error) { console.warn("Không thể xác định múi giờ:", error); }
    const zoneLocale = [
      [/^Asia\/Ho_Chi_Minh$/i, "vi"], [/^Asia\/Tokyo$/i, "ja"], [/^Asia\/Seoul$/i, "ko"],
      [/^Asia\/(Shanghai|Taipei|Hong_Kong)$/i, "zh"], [/^Europe\/Paris$/i, "fr"],
      [/^Europe\/Berlin$/i, "de"], [/^Europe\/Madrid$/i, "es"], [/^Europe\/Moscow$/i, "ru"],
      [/^Asia\/Bangkok$/i, "th"]
    ].find(([pattern]) => pattern.test(timeZone));
    return zoneLocale ? zoneLocale[1] : (languages[0] || "en").split("-")[0].toLowerCase();
  }
  function textFor(key) {
    const dictionary = activeDictionary || UI_TEXT[activeLocale] || UI_TEXT.en;
    return dictionary[key] || UI_TEXT.en[key] || key;
  }
  function applyLanguage(custom = null) {
    const dictionary = custom || UI_TEXT[activeLocale] || UI_TEXT.en;
    activeDictionary = dictionary;
    const get = (key) => dictionary[key] || UI_TEXT.en[key] || key;
    const detail = (key) => dictionary[key] || (UI_DETAILS[activeLocale] || UI_DETAILS.en)[key] || UI_DETAILS.en[key];
    document.documentElement.lang = activeLocale;
    const setText = (selector, value) => { const node = $(selector); if (node) node.textContent = value; };
    setText("#newChatButton span:last-child", get("newChat"));
    setText("#searchButton span:last-child", get("search"));
    setText("#notesButton span:last-child", get("notes"));
    setText("#memoryButton span:last-child", get("memory"));
    setText("#openSettingsButton span:last-child", get("settings"));
    setText("#returnToIntroButton", activeLocale === "vi" ? "Về phần mở đầu" : "Back to intro");
    setText("#historyLabel", get("recent"));
    el.search.placeholder = get("searchPlaceholder");
    el.input.placeholder = get("composer");
    el.inputClone.placeholder = get("composer");
    el.input.setAttribute("aria-label", get("composer"));
    el.inputClone.setAttribute("aria-label", get("composer"));
    el.search.setAttribute("aria-label", get("search"));
    setText(".disclaimer", get("disclaimer"));
    setText("#openCanvasButton", get("canvas"));
    el.sendButton.setAttribute("aria-label", get("send"));
    el.sendButtonClone.setAttribute("aria-label", get("send"));
    el.stopButton.setAttribute("aria-label", get("stop"));
    el.stopButtonClone.setAttribute("aria-label", get("stop"));
    [$("#attachButton"), $("#attachButtonClone")].forEach((button) => button.setAttribute("aria-label", get("attach")));
    setText(".canvas-header h2", activeLocale === "vi" ? "Canvas / Chạy thử Code" : "Canvas / Live Preview");
    setText("#runCanvasButton", get("run"));
    setText("#adminAvatarHeading", get("avatarTitle"));
    setText("#adminAiHeading", activeLocale === "vi" ? "Cấu hình AI" : "AI configuration");
    setText("#geminiServerHelp", activeLocale === "vi"
      ? "Gemini được gọi qua máy chủ; khóa bí mật không được gửi tới trình duyệt."
      : "Gemini runs through the server; the secret key is never sent to the browser.");
    webSearchButtons.forEach((button) => {
      button.setAttribute("aria-label", activeLocale === "vi" ? "Tìm kiếm trên web" : "Search the web");
      const label = button.querySelector("span");
      if (label) label.textContent = activeLocale === "vi" ? "Web" : "Web";
    });
    setText("#appearanceHeading", activeLocale === "vi" ? "Giao diện chat" : "Chat appearance");
    setText('label[for="themeMode"]', activeLocale === "vi" ? "Chủ đề" : "Theme");
    setText("#themeModeDark", activeLocale === "vi" ? "Tối (mặc định)" : "Dark (default)");
    setText("#themeModeLight", activeLocale === "vi" ? "Sáng" : "Light");
    setText('label[for="themeAccentColor"]', activeLocale === "vi" ? "Màu nhấn" : "Accent color");
    setText("#appearanceAutoLabel", activeLocale === "vi" ? "Theo màu nhân vật" : "Use character color");
    setText(".appearance-background-label", activeLocale === "vi" ? "Ảnh nền khung chat" : "Chat background image");
    setText("#chooseChatBackgroundButton", activeLocale === "vi" ? "Tải ảnh lên" : "Upload image");
    setText("#removeChatBackgroundButton", activeLocale === "vi" ? "Xóa ảnh" : "Remove image");
    setText("#chatBackgroundHelp", activeLocale === "vi"
      ? "Ảnh hoặc video MP4 được lưu trên thiết bị này đến khi bạn thay hoặc xóa. Nếu không có nền tùy chỉnh, giao diện tối mặc định được giữ nguyên."
      : "An image or MP4 video stays on this device until replaced or removed. Without a custom background, the original dark theme is used.");
    setText("#saveSettingsButton", get("save"));
    setText("#saveNotesButton", get("save"));
    setText("#saveMemoryButton", get("save"));
    setText(".settings-modal .modal-kicker", detail("customize"));
    setText("#settingsTitle", detail("settingsTitle"));
    setText('label[for="modelInput"]', detail("modelLabel"));
    setText("#ollamaSettings > .field-help", detail("modelHelp"));
    setText("#adminPromptHeading", activeLocale === "vi" ? "System Prompt nhân vật" : "Character system prompts");
    setText("#adminAccessHeading", detail("adminLabel"));
    setText('label[for="adminPasswordInput"]', activeLocale === "vi" ? "Mật khẩu quản trị" : "Admin password");
    el.adminPasswordInput.placeholder = detail("passwordPlaceholder");
    setText("#unlockAdminButton", activeLocale === "vi" ? "Mở quản trị" : "Unlock admin");
    setText("#adminApiKeyHeading", activeLocale === "vi" ? "API key dùng chung" : "Shared API key");
    setText(".admin-key-status .field-help", activeLocale === "vi"
      ? "Khóa được giữ ở máy chủ và dùng cho các cuộc trò chuyện; giá trị khóa không được gửi về trình duyệt."
      : "The key stays on the server for chat requests; its value is never sent to the browser.");
    setText('label[for="adminPromptCharacter"]', activeLocale === "vi" ? "Nhân vật" : "Character");
    setText('label[for="adminPromptEditor"]', "System Prompt");
    setText("#saveAdminPromptButton", activeLocale === "vi" ? "Lưu System Prompt" : "Save System Prompt");
    setText(".admin-panel > .field-help", detail("avatarHelp"));
    setText("#exportAvatarsButton", detail("export"));
    setText("#importAvatarsButton", detail("import"));
    setText("#notesModal .modal-kicker", detail("localOnly"));
    setText("#notesTitle", detail("notesTitle"));
    setText("#memoryModal .modal-kicker", detail("localOnly"));
    setText("#memoryTitle", detail("memoryTitle"));
    setText("#memoryModal .modal-body .field-help", detail("memoryHelp"));
    setText("#saveNotesButton", detail("saveNotes"));
    setText("#saveMemoryButton", detail("saveMemory"));
    [$("#closeSettingsButton"), $("#closeNotesButton"), $("#closeMemoryButton"), $("#closeCanvasButton")]
      .forEach((button) => button.setAttribute("aria-label", detail("close")));
    const greetings = get("welcome");
    const characterIndex = characters.findIndex((character) => character.id === characterId);
    setText("#welcomeTitle", Array.isArray(greetings) ? greetings[characterIndex] : greetings);
    el.notesInput.placeholder = detail("notesPlaceholder");
    el.memoryInput.placeholder = detail("memoryPlaceholder");
    applyAccountCopy();
    renderHistory();
  }
  async function translateUnknownLocale() {
    const cacheKey = `${STORE.translations}:${activeLocale}`;
    const cached = readJSON(cacheKey, null);
    if (cached && typeof cached === "object") { applyLanguage(cached); return; }
    try {
      const response = await fetch(getOllamaChatUrl(), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: settings.model, stream: false, messages: [
          { role: "system", content: `Translate every JSON value into language code "${activeLocale}". Preserve all keys and array structure; return only valid JSON.` },
          { role: "user", content: JSON.stringify({ ...UI_TEXT.en, ...UI_DETAILS.en }) }
        ] })
      });
      if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}.`);
      const result = await response.json();
      const translated = JSON.parse(result.message.content.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
      if (!translated || typeof translated !== "object") throw new Error("Ollama returned invalid translations.");
      if (!persist(cacheKey, translated)) throw new Error("Could not cache translated interface labels.");
      applyLanguage(translated);
    } catch (error) {
      console.error("Không thể dịch giao diện bằng Ollama:", error);
      showNotice(`Không thể dịch giao diện sang ${activeLanguageName}; đang dùng tiếng Anh.`);
    }
  }
  async function initializeLanguage() {
    activeLocale = determineLocale();
    try {
      activeLanguageName = new Intl.DisplayNames([navigator.language || "en"], { type: "language" }).of(activeLocale) || activeLocale;
    } catch (error) { activeLanguageName = activeLocale; }
    if (UI_TEXT[activeLocale]) applyLanguage();
    else {
      applyLanguage(UI_TEXT.en);
      translateUnknownLocale();
    }
  }
  function getCharacter(id = characterId) {
    const character = characters.find((item) => item.id === id) || characters[0];
    if (typeof customPrompts[character.id] !== "string") return character;
    return { ...character, prompt: `${customPrompts[character.id]}\n\n${TUTOR_RULE}` };
  }
  function getOllamaChatUrl() {
    const hostname = window.location.hostname.toLowerCase();
    const isLocalPage = window.location.protocol === "file:" || hostname === "localhost" ||
      hostname.endsWith(".localhost") || hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]";
    const endpoint = isLocalPage ? "http://localhost:11434" : settings.ollamaUrl;
    return `${endpoint}/api/chat`;
  }
  function stopCurrentVoice() {
    if (activeVoiceAudio) {
      activeVoiceAudio.pause();
      activeVoiceAudio.currentTime = 0;
      activeVoiceAudio = null;
      activeVoiceCharacterId = "";
    }
  }
  function playCharacterLectureVoice() {
    return Promise.resolve(null);
  }
  function resumeCharacterVoice(id, audio, options = {}) {
    return audio;
  }
  function getChat() { return chats.find((chat) => chat.id === conversationId) || null; }
  function persist(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.error(`Không thể lưu ${key}:`, error); showNotice("Không thể lưu dữ liệu. Có thể LocalStorage đã hết dung lượng."); return false; }
  }
  function persistSettings() {
    const value = !avatarStorageReady && Object.keys(legacyAvatars).length
      ? { ...settings, avatars: legacyAvatars } : settings;
    return persist(STORE.settings, value);
  }
  function openAvatarDatabase() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error("Trình duyệt không hỗ trợ IndexedDB.")); return; }
      const request = indexedDB.open(AVATAR_DB, 2);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(AVATAR_STORE)) request.result.createObjectStore(AVATAR_STORE);
        if (!request.result.objectStoreNames.contains(ACCOUNT_STORE)) request.result.createObjectStore(ACCOUNT_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Không thể mở cơ sở dữ liệu avatar."));
      request.onblocked = () => reject(new Error("Cơ sở dữ liệu avatar đang bị chặn bởi một thẻ khác."));
    });
  }
  function readAvatarsFromDatabase() {
    return new Promise((resolve, reject) => {
      const transaction = avatarDb.transaction(AVATAR_STORE, "readonly");
      const avatars = new Map();
      const request = transaction.objectStore(AVATAR_STORE).openCursor();
      request.onsuccess = () => {
        const cursor = request.result;
        if (cursor) {
          avatars.set(String(cursor.key), cursor.value);
          cursor.continue();
        }
      };
      transaction.oncomplete = () => resolve(avatars);
      transaction.onerror = () => reject(transaction.error || new Error("Không thể đọc avatar đã lưu."));
      transaction.onabort = () => reject(transaction.error || new Error("Đọc avatar đã bị hủy."));
    });
  }
  function writeAvatarToDatabase(id, image) {
    return new Promise((resolve, reject) => {
      const transaction = avatarDb.transaction(AVATAR_STORE, "readwrite");
      transaction.objectStore(AVATAR_STORE).put(image, id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Không thể lưu avatar."));
      transaction.onabort = () => reject(transaction.error || new Error("Lưu avatar đã bị hủy."));
    });
  }
  function deleteAvatarFromDatabase(id) {
    return new Promise((resolve, reject) => {
      const transaction = avatarDb.transaction(AVATAR_STORE, "readwrite");
      transaction.objectStore(AVATAR_STORE).delete(id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Không thể xóa ảnh đã lưu."));
      transaction.onabort = () => reject(transaction.error || new Error("Xóa ảnh đã bị hủy."));
    });
  }
  function writeAccountBackup(account) {
    return new Promise((resolve, reject) => {
      const transaction = avatarDb.transaction(ACCOUNT_STORE, "readwrite");
      transaction.objectStore(ACCOUNT_STORE).put(account, ACCOUNT_KEY);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Không thể sao lưu hồ sơ."));
      transaction.onabort = () => reject(transaction.error || new Error("Sao lưu hồ sơ đã bị hủy."));
    });
  }
  function dataUrlToBlob(dataUrl) {
    const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
    if (!match) throw new Error("Dữ liệu ảnh không hợp lệ.");
    const binary = atob(match[2].replace(/\s/g, ""));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return new Blob([bytes], { type: match[1] });
  }
  async function initializeAvatarStorage() {
    avatarDb = await openAvatarDatabase();
    if (navigator.storage && typeof navigator.storage.persist === "function") {
      try {
        const persistent = await navigator.storage.persist();
        if (!persistent) console.warn("Trình duyệt không cấp quyền lưu trữ bền vững cho IndexedDB.");
      } catch (error) { console.warn("Không thể yêu cầu lưu trữ bền vững:", error); }
    }
    const storedAvatars = await readAvatarsFromDatabase();
    for (const [id, dataUrl] of Object.entries(legacyAvatars)) {
      if (characters.some((character) => character.id === id) || id === "sidebar") {
        if (!storedAvatars.has(id) && typeof dataUrl === "string") {
          const image = dataUrlToBlob(dataUrl);
          await writeAvatarToDatabase(id, image);
          storedAvatars.set(id, image);
        }
      }
    }
    storedAvatars.forEach((image, id) => avatarImages.set(id, image));
    avatarStorageReady = true;
    if (Object.prototype.hasOwnProperty.call(savedSettings, "avatars")) persist(STORE.settings, settings);
  }
  async function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error("Không thể đọc ảnh để sao lưu."));
      reader.readAsDataURL(blob);
    });
  }
  function loadAvatarAsset(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = async () => {
        try { resolve(await resizeAvatar(image, "image/jpeg")); }
        catch (error) { reject(error); }
      };
      image.onerror = () => reject(new Error(`Không thể tải ảnh mặc định ${source}.`));
      image.src = source;
    });
  }
  function avatarNode(character, className = "") {
    const node = document.createElement("span");
    node.className = className;
    node.style.setProperty("--character-color", character.color);
    renderAvatarContent(node, character, character.id);
    return node;
  }
  function renderAvatarContent(node, character, avatarId) {
    node.replaceChildren();
    node.style.setProperty("--character-color", character.color);
    const image = avatarImages.get(avatarId);
    const defaultSource = avatarId === "sidebar" ? "" : DEFAULT_AVATARS[character.id];
    const fallbackIcon = character.monogram || "K";
    if (image) {
      const img = document.createElement("img");
      img.src = getAvatarUrl(avatarId, image);
      img.alt = character.name;
      node.append(img);
      img.onerror = () => {
        if (defaultSource && img.dataset.defaultFallback !== "true") {
          img.dataset.defaultFallback = "true";
          img.src = defaultSource;
        } else {
          img.remove();
          node.textContent = fallbackIcon;
        }
      };
    } else if (defaultSource) {
      const img = document.createElement("img");
      img.src = defaultSource;
      img.alt = character.name;
      img.onerror = () => { img.remove(); node.textContent = fallbackIcon; };
      node.append(img);
    } else node.textContent = fallbackIcon;
  }
  function getAvatarUrl(id, image) {
    if (typeof image === "string") return image;
    if (!avatarObjectUrls.has(id)) avatarObjectUrls.set(id, URL.createObjectURL(image));
    return avatarObjectUrls.get(id);
  }
  function setThemeAccent(preferences = appearance) {
    const character = getCharacter();
    const accent = preferences.accentColor || character.color;
    document.documentElement.style.setProperty("--theme-color", accent);
    if (preferences.accentColor) {
      const value = Number.parseInt(accent.slice(1), 16);
      const red = (value >> 16) & 255;
      const green = (value >> 8) & 255;
      const blue = value & 255;
      document.documentElement.style.setProperty("--theme-glow", `rgba(${red}, ${green}, ${blue}, .16)`);
    } else {
      document.documentElement.style.setProperty("--theme-glow", character.glow);
    }
  }
  function applyChatBackground() {
    const root = document.documentElement;
    const image = avatarImages.get(CHAT_BACKGROUND_ID);
    if (!image) {
      delete root.dataset.chatBackground;
      root.style.removeProperty("--chat-background-image");
      el.chatBackgroundVideo.pause();
      el.chatBackgroundVideo.hidden = true;
      el.chatBackgroundVideo.removeAttribute("src");
      el.chatBackgroundVideo.load();
      return;
    }
    const url = getAvatarUrl(CHAT_BACKGROUND_ID, image);
    if (image.type === "video/mp4") {
      root.dataset.chatBackground = "video";
      root.style.removeProperty("--chat-background-image");
      el.chatBackgroundVideo.src = url;
      el.chatBackgroundVideo.hidden = false;
      const playback = el.chatBackgroundVideo.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch((error) => console.warn("Không thể tự phát video nền chat:", error));
      }
      return;
    }
    root.dataset.chatBackground = "custom";
    root.style.setProperty("--chat-background-image", `url("${url}")`);
    el.chatBackgroundVideo.pause();
    el.chatBackgroundVideo.hidden = true;
    el.chatBackgroundVideo.removeAttribute("src");
    el.chatBackgroundVideo.load();
  }
  function applyAppearance(preferences = appearance) {
    document.documentElement.dataset.theme = preferences.mode === "light" ? "light" : "dark";
    setThemeAccent(preferences);
    applyChatBackground();
  }
  function renderChatBackgroundControls() {
    const image = avatarImages.get(CHAT_BACKGROUND_ID);
    el.chatBackgroundPreview.hidden = !image;
    el.removeChatBackgroundButton.hidden = !image;
    if (image) {
      const url = getAvatarUrl(CHAT_BACKGROUND_ID, image);
      if (image.type === "video/mp4") {
        el.chatBackgroundPreview.style.removeProperty("background-image");
        el.chatBackgroundPreviewVideo.src = url;
        el.chatBackgroundPreviewVideo.hidden = false;
        const playback = el.chatBackgroundPreviewVideo.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch((error) => console.warn("Không thể phát video xem trước:", error));
        }
        el.chatBackgroundStatus.textContent = "Video nền đã lưu trên thiết bị.";
      } else {
        el.chatBackgroundPreviewVideo.pause();
        el.chatBackgroundPreviewVideo.hidden = true;
        el.chatBackgroundPreviewVideo.removeAttribute("src");
        el.chatBackgroundPreviewVideo.load();
        el.chatBackgroundPreview.style.backgroundImage = `url("${url}")`;
        el.chatBackgroundStatus.textContent = "Ảnh nền đã lưu trên thiết bị.";
      }
    } else {
      el.chatBackgroundPreview.style.removeProperty("background-image");
      el.chatBackgroundPreviewVideo.pause();
      el.chatBackgroundPreviewVideo.hidden = true;
      el.chatBackgroundPreviewVideo.removeAttribute("src");
      el.chatBackgroundPreviewVideo.load();
      el.chatBackgroundStatus.textContent = "";
    }
  }
  async function saveChatBackground(file) {
    if (!file) return;
    const isVideo = file.type === "video/mp4" || file.name.toLowerCase().endsWith(".mp4");
    const isImage = file.type.startsWith("image/");
    if (!isImage && !isVideo) {
      el.chatBackgroundStatus.textContent = "Chỉ hỗ trợ ảnh hoặc video MP4.";
      return;
    }
    if (!avatarDb) {
      el.chatBackgroundStatus.textContent = "Không thể lưu ảnh nền vì bộ nhớ trên thiết bị chưa sẵn sàng.";
      showNotice(el.chatBackgroundStatus.textContent, true);
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    try {
      if (isImage) {
        await new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = resolve;
          image.onerror = () => reject(new Error("Không thể mở ảnh đã chọn."));
          image.src = previewUrl;
        });
      }
      const background = isVideo ? new Blob([file], { type: "video/mp4" }) : file;
      await writeAvatarToDatabase(CHAT_BACKGROUND_ID, background);
      const oldUrl = avatarObjectUrls.get(CHAT_BACKGROUND_ID);
      avatarObjectUrls.delete(CHAT_BACKGROUND_ID);
      avatarImages.set(CHAT_BACKGROUND_ID, background);
      applyChatBackground();
      renderChatBackgroundControls();
      if (oldUrl) URL.revokeObjectURL(oldUrl);
    } catch (error) {
      console.error("Không thể lưu ảnh nền chat:", error);
      el.chatBackgroundStatus.textContent = "Không thể lưu ảnh nền trên thiết bị.";
      showNotice(el.chatBackgroundStatus.textContent, true);
    } finally {
      URL.revokeObjectURL(previewUrl);
    }
  }
  async function removeChatBackground() {
    if (!avatarImages.has(CHAT_BACKGROUND_ID)) return;
    if (!avatarDb) {
      el.chatBackgroundStatus.textContent = "Không thể xóa ảnh nền vì bộ nhớ trên thiết bị chưa sẵn sàng.";
      showNotice(el.chatBackgroundStatus.textContent, true);
      return;
    }
    try {
      await deleteAvatarFromDatabase(CHAT_BACKGROUND_ID);
      const oldUrl = avatarObjectUrls.get(CHAT_BACKGROUND_ID);
      avatarObjectUrls.delete(CHAT_BACKGROUND_ID);
      avatarImages.delete(CHAT_BACKGROUND_ID);
      applyChatBackground();
      renderChatBackgroundControls();
      if (oldUrl) URL.revokeObjectURL(oldUrl);
    } catch (error) {
      console.error("Không thể xóa ảnh nền chat:", error);
      el.chatBackgroundStatus.textContent = "Không thể xóa ảnh nền trên thiết bị.";
      showNotice(el.chatBackgroundStatus.textContent, true);
    }
  }
  function initializeLoginBanner() {
    const changeAvatar = () => {
      const currentId = el.loginBanner.dataset.characterId;
      const candidates = characters.filter((character) => character.id !== currentId);
      const character = candidates[Math.floor(Math.random() * candidates.length)] || characters[0];
      el.loginBanner.classList.remove("is-changing");
      void el.loginBanner.offsetWidth;
      el.loginBanner.dataset.characterId = character.id;
      el.loginBanner.src = DEFAULT_AVATARS[character.id];
      el.loginBanner.alt = character.name;
      el.loginBanner.classList.add("is-changing");
    };
    el.loginBanner.onerror = () => {
      const fallback = characters.find((character) => character.id !== el.loginBanner.dataset.characterId) || characters[0];
      el.loginBanner.dataset.characterId = fallback.id;
      el.loginBanner.src = DEFAULT_AVATARS[fallback.id];
    };
    changeAvatar();
    window.setInterval(changeAvatar, 10000);
  }
  async function saveLoginBanner(file) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) {
      showNotice("Hãy chọn ảnh hợp lệ có dung lượng tối đa 8 MB.", true);
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    const preview = new Image();
    preview.onload = async () => {
      try {
        await writeAvatarToDatabase("login-banner", file);
        const oldUrl = avatarObjectUrls.get("login-banner");
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        avatarObjectUrls.delete("login-banner");
        avatarImages.set("login-banner", file);
        el.loginBanner.dataset.fallback = "false";
        el.loginBanner.src = getAvatarUrl("login-banner", file);
        showNotice("Ảnh nền đăng nhập đã được lưu trên thiết bị.");
      } catch (error) {
        console.error("Không thể lưu ảnh nền đăng nhập:", error);
        showNotice("Không thể lưu ảnh nền vào IndexedDB.", true);
      } finally {
        URL.revokeObjectURL(previewUrl);
      }
    };
    preview.onerror = () => {
      URL.revokeObjectURL(previewUrl);
      showNotice("Không thể mở ảnh đã chọn.", true);
    };
    preview.src = previewUrl;
  }
  function updateCharacterChrome(animate = false) {
    const character = getCharacter();
    setThemeAccent();
    if (el.favicon) el.favicon.href = getAvatarUrl(character.id, avatarImages.get(character.id) || DEFAULT_AVATARS[character.id]);
    renderAccountControls();
    el.triggerAvatar.replaceChildren(avatarNode(character, "avatar-image"));
    el.triggerName.textContent = character.name;
    el.hero.replaceChildren(avatarNode(character, "avatar-image"));
    const greetings = textFor("welcome");
    const index = characters.findIndex((item) => item.id === character.id);
    const greeting = Array.isArray(greetings) ? greetings[index] : greetings;
    if (animate && !el.welcome.hidden) {
      el.hero.classList.remove("avatar-bounce-in");
      void el.hero.offsetWidth;
      el.hero.classList.add("avatar-bounce-in");
      typeWelcomeGreeting(greeting);
    } else {
      cancelAnimationFrame(welcomeTypingFrame);
      welcomeTypingFrame = 0;
      el.title.classList.remove("is-typing");
      el.title.textContent = greeting;
    }
    renderDropdown();
  }
  function typeWelcomeGreeting(greeting) {
    cancelAnimationFrame(welcomeTypingFrame);
    const charactersToType = Array.from(greeting);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.title.classList.remove("is-typing");
      el.title.textContent = greeting;
      return;
    }
    el.title.textContent = "";
    el.title.classList.add("is-typing");
    let typed = 0;
    let lastStep = 0;
    const typeFrame = (now) => {
      if (typed < charactersToType.length && now - lastStep >= 32) {
        el.title.textContent += charactersToType[typed++];
        lastStep = now;
      }
      if (typed < charactersToType.length) welcomeTypingFrame = requestAnimationFrame(typeFrame);
      else {
        welcomeTypingFrame = 0;
        el.title.classList.remove("is-typing");
      }
    };
    welcomeTypingFrame = requestAnimationFrame(typeFrame);
  }
  function renderDropdown() {
    el.dropdown.replaceChildren();
    characters.forEach((character) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `character-option${character.id === characterId ? " selected" : ""}`;
      button.dataset.color = character.color;
      button.style.setProperty("--item-color", character.color);
      button.style.setProperty("--item-glow", character.glow);
      button.append(avatarNode(character, "avatar-image"));
      const name = document.createElement("span");
      name.className = "character-option-name";
      name.textContent = character.name;
      button.append(name);
      button.addEventListener("click", () => selectCharacter(character.id));
      el.dropdown.append(button);
    });
  }
  function selectCharacter(id) {
    characterId = id;
    updateCharacterChrome(true);
    hideAnimatedPanel(el.dropdown);
    el.trigger.setAttribute("aria-expanded", "false");
    const chat = getChat();
    if (chat && !chat.messages.length) chat.characterId = id;
  }
  function renderHistory() {
    el.history.replaceChildren();
    const term = el.search.value.trim().toLocaleLowerCase();
    const filtered = chats.filter((chat) => !term || chat.title.toLocaleLowerCase().includes(term) ||
      chat.messages.some((message) => message.text.toLocaleLowerCase().includes(term)));
    if (!filtered.length) {
      const empty = document.createElement("p");
      empty.className = "empty-history";
      empty.textContent = activeLocale === "vi" ? "Lịch sử trò chuyện sẽ xuất hiện ở đây." : "Your conversation history will appear here.";
      el.history.append(empty);
      return;
    }
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const groups = new Map();
    filtered.sort((a, b) => b.updatedAt - a.updatedAt).forEach((chat) => {
      const day = new Date(chat.updatedAt).toDateString();
      const group = day === today ? textFor("today") : day === yesterday ? textFor("yesterday") : textFor("older");
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(chat);
    });
    groups.forEach((items, label) => {
      const heading = document.createElement("div");
      heading.className = "history-group-title";
      heading.textContent = label;
      el.history.append(heading);
      items.forEach((chat) => {
        const row = document.createElement("div");
        row.className = `history-row${chat.id === conversationId ? " active" : ""}`;
        if (chat.id === pendingHistoryEntryId) {
          row.classList.add("is-entering");
          row.addEventListener("animationend", (event) => {
            if (event.animationName !== "historyEnter") return;
            pendingHistoryEntryId = "";
            row.classList.remove("is-entering");
          }, { once: true });
        }
        const open = document.createElement("button");
        open.type = "button";
        open.className = "history-item";
        open.textContent = chat.title || "Đoạn chat mới";
        open.title = open.textContent;
        open.addEventListener("click", () => openChat(chat.id));
        const bookmark = document.createElement("button");
        bookmark.type = "button";
        bookmark.className = "history-bookmark";
        bookmark.append(iconSvg("bookmark"));
        bookmark.classList.toggle("is-bookmarked", chat.bookmarked);
        bookmark.title = chat.bookmarked ? "Xóa khỏi Bộ nhớ" : "Lưu vào Bộ nhớ";
        bookmark.setAttribute("aria-label", bookmark.title);
        bookmark.addEventListener("click", () => {
          chat.bookmarked = !chat.bookmarked;
          if (persist(STORE.chats, chats)) renderHistory();
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "history-delete";
        remove.append(iconSvg("close"));
        remove.title = "Xóa đoạn chat";
        remove.setAttribute("aria-label", `Xóa ${chat.title}`);
        remove.addEventListener("click", () => deleteChat(chat.id, row));
        row.append(open, bookmark, remove);
        el.history.append(row);
      });
    });
  }
  function newChat() {
    if (abortController) abortController.abort();
    clearTypingIndicator();
    if (welcomeTransitionCleanup) welcomeTransitionCleanup(false);
    conversationId = null;
    el.messages.replaceChildren();
    el.welcome.hidden = false;
    el.welcome.classList.remove("screen-enter");
    void el.welcome.offsetWidth;
    el.welcome.classList.add("screen-enter");
    el.chatComposer.hidden = true;
    clearNotice();
    renderHistory();
    hideSidebar();
    el.input.focus();
  }
  function openChat(id) {
    const chat = chats.find((item) => item.id === id);
    if (!chat) return;
    if (abortController) abortController.abort();
    conversationId = id;
    characterId = chat.characterId;
    updateCharacterChrome();
    renderMessages(chat);
    renderHistory();
    hideSidebar();
  }
  function deleteChat(id, row) {
    if (row && row.isConnected) {
      row.classList.remove("is-entering");
      row.classList.add("is-removing");
      window.setTimeout(() => finishDeleteChat(id), 180);
      return;
    }
    finishDeleteChat(id);
  }
  function finishDeleteChat(id) {
    const previousChats = chats;
    chats = chats.filter((chat) => chat.id !== id);
    if (!persist(STORE.chats, chats)) { chats = previousChats; renderHistory(); return; }
    if (conversationId === id) newChat();
    renderHistory();
  }
  function showNotice(message, chat = false) {
    const target = chat ? el.chatNotice : el.notice;
    target.textContent = message;
    target.hidden = false;
  }
  function clearNotice() { el.notice.hidden = true; el.chatNotice.hidden = true; }
  function clearTypingIndicator() {
    const indicator = $("#chatArea .typing-indicator");
    if (indicator) indicator.remove();
  }
  function setAttachment(file) {
    if (!file) return;
    const inChat = Boolean(getChat() && getChat().messages.length);
    const reader = new FileReader();
    reader.onload = () => {
      if (file.type.startsWith("image/")) {
        attachment = { name: file.name, data: String(reader.result).split(",")[1], mime: file.type };
      } else {
        attachment = { name: file.name, text: String(reader.result) };
      }
      renderAttachment();
    };
    reader.onerror = () => showNotice("Không thể đọc tệp đã chọn.", inChat);
    if (file.type.startsWith("image/")) reader.readAsDataURL(file);
    else if (/\.(txt|md|csv|json)$/i.test(file.name)) reader.readAsText(file);
    else { showNotice("Chỉ hỗ trợ ảnh và tệp văn bản TXT, MD, CSV hoặc JSON.", inChat); return; }
  }
  function renderAttachment() {
    [el.preview, el.previewClone].forEach((preview) => {
      preview.replaceChildren();
      preview.hidden = !attachment;
      if (attachment) {
        const label = document.createElement("span");
        label.textContent = `Ảnh đính kèm: ${attachment.name}`;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.append(iconSvg("close"));
        remove.setAttribute("aria-label", "Bỏ ảnh đính kèm");
        remove.addEventListener("click", () => { attachment = null; el.imageInput.value = ""; renderAttachment(); });
        preview.append(label, remove);
      }
    });
    updateSendButtonState();
  }
  function createChat() {
    const chat = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, characterId, title: "Đoạn chat mới",
      updatedAt: Date.now(), bookmarked: false, messages: [] };
    chats.unshift(chat);
    conversationId = chat.id;
    pendingHistoryEntryId = chat.id;
    persist(STORE.chats, chats);
    return chat;
  }
  function renderMessages(chat) {
    clearTypingIndicator();
    if (welcomeTransitionCleanup) welcomeTransitionCleanup(chat.messages.length > 0);
    el.messages.replaceChildren();
    el.welcome.hidden = chat.messages.length > 0;
    el.chatComposer.hidden = !chat.messages.length;
    chat.messages.forEach((message, index) => appendMessage(message, chat.characterId, index, previousUserPrompt(chat.messages, index)));
    scrollBottom();
  }
  function previousUserPrompt(messages, index) {
    for (let cursor = index - 1; cursor >= 0; cursor -= 1) {
      if (messages[cursor].role === "user") return messages[cursor].text;
    }
    return "";
  }
  function isStudyRequest(text) {
    const message = String(text || "");
    const studyPhrases = /giải thích|bài tập|công thức|định luật|giảng bài|lịch sử|kiểm tra/i;
    const studyWords = /(?:^|[^\p{L}\p{N}])(?:học|toán|lý|hóa|code|đố)(?=$|[^\p{L}\p{N}])/iu;
    return studyPhrases.test(message) || studyWords.test(message);
  }
  function appendMessage(message, id, index, prompt = "") {
    const character = getCharacter(id);
    const row = document.createElement("article");
    row.className = `message-row ${message.role}`;
    if (message.role === "assistant") row.append(avatarNode(character, "message-avatar"));
    const content = document.createElement("div");
    content.className = "message-content";
    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    if (message.role === "user") {
      bubble.textContent = message.text;
      if (launchingMessages.has(message)) {
        row.classList.add("is-launching");
        const clearLaunch = (event) => {
          if (event.animationName !== "messageLaunch") return;
          launchingMessages.delete(message);
          bubble.removeEventListener("animationend", clearLaunch);
        };
        bubble.addEventListener("animationend", clearLaunch);
      }
    }
    else {
      bubble.innerHTML = renderMarkdown(message.text);
      renderMath(bubble);
      renderMermaid(bubble);
    }
    content.append(bubble);
    if (message.image || message.attachmentName) {
      const attachmentLabel = document.createElement("div");
      attachmentLabel.className = "message-attachment";
      attachmentLabel.append(iconSvg("attachment"));
      const attachmentName = document.createElement("span");
      attachmentName.textContent = message.attachmentName || message.image.name;
      attachmentLabel.append(attachmentName);
      content.append(attachmentLabel);
    }
    if (message.role === "assistant") {
      const actions = document.createElement("div");
      actions.className = "message-actions";
      const isStudyMessage = isStudyRequest(prompt);
      actions.classList.toggle("has-study-content", isStudyMessage);
      const studyButtons = [];
      const language = studyLanguage(message.text);
      const studyActions = [
        { type: "flashcards", icon: "flashcards", emoji: "🗂️", vi: "Tạo thẻ ghi nhớ", en: "Create flashcards" }
      ];
      studyActions.forEach((action) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "study-action";
        button.setAttribute("aria-label", action[language === "vi" ? "vi" : "en"]);
        button.title = button.getAttribute("aria-label");
        button.append(iconSvg(action.icon));
        const label = document.createElement("span");
        label.textContent = `${action.emoji} ${action[language === "vi" ? "vi" : "en"]}`;
        button.append(label);
        button.addEventListener("click", () => generateStudyAid(button, studyButtons, message.text, language));
        studyButtons.push(button);
        actions.append(button);
      });
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "message-action-icon";
      copy.append(iconSvg("copy"));
      copy.setAttribute("aria-label", textFor("copy"));
      copy.title = textFor("copy");
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(message.text);
          copy.replaceChildren(iconSvg("check"));
          setTimeout(() => { if (copy.isConnected) copy.replaceChildren(iconSvg("copy")); }, 1200);
        }
        catch (error) { console.error("Không thể sao chép:", error); showNotice("Không thể sao chép nội dung.", true); }
      });
      const saveNote = document.createElement("button");
      saveNote.type = "button";
      saveNote.className = "message-action-icon";
      saveNote.append(iconSvg("bookmark"));
      saveNote.setAttribute("aria-label", language === "vi" ? "Lưu ghi chú" : "Save note");
      saveNote.title = saveNote.getAttribute("aria-label");
      saveNote.addEventListener("click", () => saveMessageAsNote(message.text, language));
      const regenerate = document.createElement("button");
      regenerate.type = "button";
      regenerate.className = "message-action-icon";
      regenerate.append(iconSvg("refresh"));
      regenerate.setAttribute("aria-label", textFor("regenerate"));
      regenerate.title = textFor("regenerate");
      regenerate.addEventListener("click", () => regenerateAnswer(index));
      actions.append(copy, saveNote, regenerate);
      if (containsRunnableContent(message.text) || message.text.length > 1500) {
        const canvas = document.createElement("button");
        canvas.type = "button";
        canvas.className = "message-action-icon";
        canvas.append(iconSvg("canvas"));
        canvas.setAttribute("aria-label", textFor("openCanvas"));
        canvas.title = textFor("openCanvas");
        canvas.addEventListener("click", () => openCanvas(message.text));
        actions.append(canvas);
      }
      content.append(actions);
    }
    row.append(content);
    el.messages.append(row);
    return row;
  }
  function renderMarkdown(text) {
    text = normalizeMathMarkup(text);
    const formulas = [];
    const protectedText = String(text).replace(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\]|(?<!\\)\$(?!\$)[^\n$]+?\$)/g, (formula) => {
      const token = `KESSOKUMATHX${formulas.length}X`;
      formulas.push(formula);
      return token;
    });
    if (window.marked && typeof window.marked.parse === "function") {
      try {
        const parsed = window.marked.parse(escapeHtml(protectedText), { gfm: true, breaks: true });
        return restoreFormulaTokens(sanitizeMarkdownHtml(parsed), formulas);
      } catch (error) {
        console.error("Không thể render Markdown:", error);
      }
    }
    const blocks = [];
    let safe = protectedText.replace(/\r\n?/g, "\n").replace(/```([\w+-]*)[ \t]*\n([\s\S]*?)```/g, (match, lang, code) => {
      const token = `@@BLOCK${blocks.length}@@`;
      if (String(lang).toLowerCase() === "mermaid") {
        blocks.push(`<div class="mermaid">${escapeHtml(code.trim())}</div>`);
      } else {
        blocks.push(`<div class="code-block"><div class="code-header">${escapeHtml(lang || "code")}</div><pre><code>${escapeHtml(code.replace(/\n$/, ""))}</code></pre></div>`);
      }
      return `\n${token}\n`;
    });
    safe = escapeHtml(safe).replace(/^### (.+)$/gm, "<h3>$1</h3>").replace(/^## (.+)$/gm, "<h2>$1</h2>")
      .replace(/^# (.+)$/gm, "<h1>$1</h1>").replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(?!\*)(.+?)\*/g, "<em>$1</em>");
    const output = [];
    let listType = null;
    let items = [];
    const flushList = () => {
      if (items.length) output.push(`<${listType}>${items.map((item) => `<li>${item}</li>`).join("")}</${listType}>`);
      items = [];
      listType = null;
    };
    safe.split("\n").forEach((line) => {
      const code = line.match(/^@@BLOCK(\d+)@@$/);
      const unordered = line.match(/^\s*[-*+] (.+)$/);
      const ordered = line.match(/^\s*\d+[.)] (.+)$/);
      if (unordered || ordered) {
        const nextType = unordered ? "ul" : "ol";
        if (listType && listType !== nextType) flushList();
        listType = nextType;
        items.push((unordered || ordered)[1]);
        return;
      }
      flushList();
      if (code) output.push(blocks[Number(code[1])] || "");
      else if (/^<h[1-3]>/.test(line)) output.push(line);
      else if (/^&gt; ?/.test(line)) output.push(`<blockquote>${line.replace(/^&gt; ?/, "")}</blockquote>`);
      else if (line) output.push(`<p>${line}</p>`);
    });
    flushList();
    return restoreFormulaTokens(output.join(""), formulas);
  }
  function restoreFormulaTokens(html, formulas) {
    return formulas.reduce((result, formula, index) => result.split(`KESSOKUMATHX${index}X`).join(escapeHtml(formula)), html);
  }
  function sanitizeMarkdownHtml(html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    template.content.querySelectorAll("pre > code.language-mermaid").forEach((code) => {
      const diagram = document.createElement("div");
      diagram.className = "mermaid";
      diagram.textContent = code.textContent;
      code.parentElement.replaceWith(diagram);
    });
    const allowedTags = new Set(["P", "BR", "HR", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI",
      "STRONG", "EM", "DEL", "BLOCKQUOTE", "PRE", "CODE", "A", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD",
      "DIV", "SPAN"]);
    template.content.querySelectorAll("*").forEach((node) => {
      if (!allowedTags.has(node.tagName)) {
        node.replaceWith(...node.childNodes);
        return;
      }
      Array.from(node.attributes).forEach((attribute) => {
        const name = attribute.name.toLowerCase();
        if (name === "href" && node.tagName === "A") {
          let protocol = "";
          try { protocol = new URL(attribute.value, document.baseURI).protocol; }
          catch (error) { protocol = ""; }
          if (!["http:", "https:", "mailto:"].includes(protocol)) node.removeAttribute(attribute.name);
        } else if (name === "align" && ["TH", "TD"].includes(node.tagName)
          && ["left", "center", "right"].includes(attribute.value.toLowerCase())) {
          return;
        } else if (name === "style" && ["TH", "TD"].includes(node.tagName)
          && /^\s*text-align\s*:\s*(left|center|right)\s*;?\s*$/i.test(attribute.value)) {
          return;
        } else if (name === "class" && ["CODE", "DIV", "SPAN"].includes(node.tagName)
          && /^(?:language-[\w+-]+|code-block|code-header|mermaid)$/.test(attribute.value)) {
          return;
        } else node.removeAttribute(attribute.name);
      });
    });
    return template.innerHTML;
  }
  function renderMath(element) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } catch (error) { console.error("Không thể render công thức bằng KaTeX:", error); }
  }
  function renderMermaid(element) {
    const mermaid = window.mermaid;
    if (!mermaid || typeof mermaid.run !== "function") return;
    const nodes = Array.from(element.querySelectorAll(".mermaid"));
    if (!nodes.length) return;
    try {
      if (!mermaidInitialized) {
        mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "dark" });
        mermaidInitialized = true;
      }
      Promise.resolve(mermaid.run({ nodes })).catch((error) => {
        console.error("Không thể render sơ đồ Mermaid:", error);
      });
    } catch (error) {
      console.error("Không thể khởi tạo Mermaid:", error);
    }
  }
  function normalizeMathMarkup(text) {
    return String(text).split(/(```[\s\S]*?```)/g).map((part, index) => {
      if (index % 2) return part;
      let normalized = part
        .replace(/\\\(([\s\S]*?)\\\]/g, "\\($1\\)")
        .replace(/\\\[([\s\S]*?)\\\)/g, "\\[$1\\]")
        .replace(/(?<!\$)\$\$([^$\n]+)\$(?!\$)/g, (_, formula) => `$$${formula}$$`)
        .replace(/(?<!\$)\$(?!\$)([^$\n]+)\$\$(?!\$)/g, (_, formula) => `$${formula}$`);
      const normalizeBody = (formula) => repairLatexBraces(formula
        .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, (_, value) => `_{${value.trim()}}`)
        .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, (_, value) => `^{${value.trim()}}`));
      normalized = normalized.replace(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$(?!\$)[^\n$]+?\$)/g,
        (formula) => {
          if (formula.startsWith("$$")) return `$$${normalizeBody(formula.slice(2, -2))}$$`;
          if (formula.startsWith("\\[")) return `\\[${normalizeBody(formula.slice(2, -2))}\\]`;
          if (formula.startsWith("\\(")) return `\\(${normalizeBody(formula.slice(2, -2))}\\)`;
          return `$${normalizeBody(formula.slice(1, -1))}$`;
        });
      normalized = normalized.replace(
        /([A-Za-z][A-Za-z0-9]*)((?:\s*<(?:sub|sup)\b[^>]*>[^<>]+<\/(?:sub|sup)>)+)([A-Za-z0-9]*)/gi,
        (_, base, tags, suffix) => {
          const latexTags = tags
            .replace(/<sub\b[^>]*>([^<>]+)<\/sub>/gi, (_, value) => `_{${value.trim()}}`)
            .replace(/<sup\b[^>]*>([^<>]+)<\/sup>/gi, (_, value) => `^{${value.trim()}}`);
          return `$${base}${latexTags}${suffix}$`;
        });
      return normalized.replace(/<\/?(?:sub|sup)\b[^>]*>/gi, "");
    }).join("");
  }
  function repairLatexBraces(formula) {
    let depth = 0;
    let backslashes = 0;
    let repaired = "";
    for (const character of formula) {
      if (character === "\\") {
        backslashes += 1;
        repaired += character;
        continue;
      }
      const escaped = backslashes % 2 === 1;
      backslashes = 0;
      if (!escaped && character === "{") depth += 1;
      else if (!escaped && character === "}") {
        if (depth === 0) continue;
        depth -= 1;
      }
      repaired += character;
    }
    return repaired + "}".repeat(depth);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function containsRunnableContent(text) {
    return /```(?:html|css|javascript|js)\b|<!doctype\s+html|<html[\s>]|<script[\s>]/i.test(text);
  }
  function openCanvas(text = "") {
    const fenced = text.match(/```(html|css|javascript|js)?\s*\n([\s\S]*?)```/i);
    const language = fenced && fenced[1] ? fenced[1].toLowerCase() : "";
    canvasMode = language === "js" ? "javascript" : language || "html";
    el.canvasEditor.value = fenced ? fenced[2] : text;
    el.canvasStatus.textContent = "";
    showAnimatedPanel(el.canvas);
    runCanvasPreview();
  }
  function runCanvasPreview() {
    const code = el.canvasEditor.value;
    if (!code.trim()) {
      el.canvasPreview.srcdoc = "";
    } else if (canvasMode === "javascript" || /\b(document\.|window\.|console\.|function\s|(?:const|let|var)\s+\w+\s*=|=>)/.test(code)) {
      el.canvasPreview.srcdoc = `<!doctype html><meta charset="utf-8"><body><script>${code.replace(/<\/script/gi, "<\\/script")}<\/script></body>`;
    } else if (canvasMode === "css" || (/^[\s\S]*\{[\s\S]*:[\s\S]*;?[\s\S]*\}/.test(code) && !/[.!?]\s/.test(code))) {
      el.canvasPreview.srcdoc = `<!doctype html><meta charset="utf-8"><style>${code}</style><div style="font:14px sans-serif">CSS preview</div>`;
    } else if (/<(?:!doctype|html|body|div|main|section|h[1-6]|script|style)\b/i.test(code)) {
      el.canvasPreview.srcdoc = code;
    } else {
      el.canvasPreview.srcdoc = `<!doctype html><meta charset="utf-8"><pre style="white-space:pre-wrap;font:14px/1.6 sans-serif">${escapeHtml(code)}</pre>`;
    }
    el.canvasStatus.textContent = activeLocale === "vi" ? "Đã cập nhật bản xem trước." : "Preview updated.";
  }
  function scrollBottom(smooth = false) {
    requestAnimationFrame(() => {
      const chatArea = $("#chatArea");
      const behavior = smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
      chatArea.scrollTo({ top: chatArea.scrollHeight, behavior });
    });
  }
  function transitionWelcomeToChat() {
    const source = el.welcome.querySelector(".welcome-composer");
    const target = el.chatComposer;
    if (!source || el.welcome.hidden) {
      el.welcome.hidden = true;
      target.hidden = false;
      return;
    }
    const sourceRect = source.getBoundingClientRect();
    target.hidden = false;
    target.classList.add("is-launch-target");
    const targetRect = target.getBoundingClientRect();
    el.welcome.classList.add("is-exiting");
    source.classList.add("composer-flight");
    Object.assign(source.style, {
      position: "fixed",
      top: `${sourceRect.top}px`,
      left: `${sourceRect.left}px`,
      width: `${sourceRect.width}px`,
      height: `${sourceRect.height}px`,
      margin: "0",
      zIndex: "20",
      pointerEvents: "none"
    });
    source.getBoundingClientRect();

    let finished = false;
    let fallbackTimer = 0;
    const finish = (showChat) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      source.removeEventListener("transitionend", onTransitionEnd);
      source.classList.remove("composer-flight");
      ["position", "top", "left", "width", "height", "margin", "z-index", "pointer-events"]
        .forEach((property) => source.style.removeProperty(property));
      el.welcome.classList.remove("is-exiting");
      el.welcome.hidden = showChat;
      target.classList.remove("is-launch-target");
      target.hidden = !showChat;
      if (welcomeTransitionCleanup === cancel) welcomeTransitionCleanup = null;
    };
    const onTransitionEnd = (event) => {
      if (event.target === source && event.propertyName === "top") finish(true);
    };
    const cancel = (showChat) => finish(showChat);
    welcomeTransitionCleanup = cancel;
    source.addEventListener("transitionend", onTransitionEnd);
    requestAnimationFrame(() => {
      if (finished) return;
      source.style.top = `${targetRect.top}px`;
      source.style.left = `${targetRect.left}px`;
      source.style.width = `${targetRect.width}px`;
      source.style.height = `${targetRect.height}px`;
    });
    fallbackTimer = window.setTimeout(() => finish(true), 600);
  }
  function setSendingState(sending) {
    [el.form, el.formClone].forEach((form) => form.classList.toggle("is-sending", sending));
    [el.sendButton, el.sendButtonClone].forEach((button) => {
      if (!sending) {
        button.hidden = false;
        button.classList.remove("send-launch");
        return;
      }
      if (!button.classList.contains("send-launch")) {
        button.hidden = true;
        return;
      }
      const icon = button.querySelector("svg");
      const hideAfterLaunch = (event) => {
        if (event.animationName !== "sendLaunch") return;
        icon.removeEventListener("animationend", hideAfterLaunch);
        if (isSending) button.hidden = true;
      };
      icon.addEventListener("animationend", hideAfterLaunch);
    });
    [el.stopButton, el.stopButtonClone].forEach((button) => {
      button.hidden = !sending;
      button.classList.remove("is-entering");
      if (sending) {
        void button.offsetWidth;
        button.classList.add("is-entering");
      }
    });
  }
  function updateSendButtonState() {
    const hasContent = Boolean(el.input.value.trim() || el.inputClone.value.trim() || attachment);
    [el.sendButton, el.sendButtonClone].forEach((button) => button.classList.toggle("has-text", hasContent));
  }
  function addButtonRipple(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    const button = event.target instanceof Element ? event.target.closest("button:not(:disabled)") : null;
    if (!button) return;
    const bounds = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "button-ripple";
    ripple.style.left = `${event.clientX - bounds.left}px`;
    ripple.style.top = `${event.clientY - bounds.top}px`;
    button.classList.add("ripple-host");
    button.querySelectorAll(".button-ripple").forEach((oldRipple) => oldRipple.remove());
    const cleanup = () => {
      ripple.remove();
      if (!button.querySelector(".button-ripple")) button.classList.remove("ripple-host");
    };
    ripple.addEventListener("animationend", cleanup, { once: true });
    button.append(ripple);
    window.setTimeout(cleanup, 650);
  }
  function typingIndicator(character) {
    const indicator = document.createElement("div");
    indicator.className = "typing-indicator";
    indicator.style.setProperty("--character-color", character.color);
    const avatar = avatarNode(character, "message-avatar");
    avatar.style.setProperty("--character-color", character.color);
    indicator.append(avatar);
    const wave = document.createElement("span");
    wave.className = "typing-wave";
    wave.setAttribute("aria-label", "Đang suy nghĩ");
    wave.setAttribute("role", "img");
    for (let index = 0; index < 4; index += 1) wave.append(document.createElement("i"));
    const label = document.createElement("span");
    label.className = "thinking-label";
    label.textContent = "Đang suy nghĩ";
    label.dataset.shimmer = label.textContent;
    const thinkingWave = document.createElement("span");
    thinkingWave.className = "thinking-wave";
    thinkingWave.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 3; index += 1) {
      const dot = document.createElement("span");
      dot.textContent = ".";
      thinkingWave.append(dot);
    }
    indicator.append(wave, label, thinkingWave);
    return indicator;
  }
  function createStreamingRenderer(chat) {
    let row = null;
    let bubble = null;
    let bubbleText = null;
    let pendingCharacters = [];
    let renderFrame = 0;
    let lastRenderTime = 0;
    let characterRemainder = 0;
    let finishState = null;
    let finishResolve = null;
    const finishRendering = () => {
      if (!finishState) return;
      const state = finishState;
      finishState = null;
      const activeChat = getChat();
      if (activeChat && activeChat.id === chat.id) {
        if (row && row.isConnected) row.remove();
        appendMessage({ role: "assistant", text: state.text }, chat.characterId, state.index, state.prompt);
        scrollBottom();
      }
      const resolve = finishResolve;
      finishResolve = null;
      if (resolve) resolve();
    };
    const renderUpdate = (now) => {
      renderFrame = 0;
      if (!bubbleText || !bubbleText.parentNode || !bubbleText.parentNode.isConnected) {
        pendingCharacters = [];
        lastRenderTime = 0;
        characterRemainder = 0;
        finishRendering();
        return;
      }
      if (!lastRenderTime) lastRenderTime = now;
      const elapsed = Math.min(now - lastRenderTime, 100);
      lastRenderTime = now;
      characterRemainder += elapsed * STREAM_CHARACTERS_PER_SECOND / 1000;
      const count = Math.min(pendingCharacters.length, Math.floor(characterRemainder));
      if (count > 0) {
        bubbleText.appendData(pendingCharacters.splice(0, count).join(""));
        characterRemainder -= count;
        scrollBottom();
      }
      if (pendingCharacters.length) {
        renderFrame = requestAnimationFrame(renderUpdate);
        return;
      }
      lastRenderTime = 0;
      characterRemainder = 0;
      finishRendering();
    };
    const scheduleRenderUpdate = () => {
      if (!renderFrame) renderFrame = requestAnimationFrame(renderUpdate);
    };
    const render = (text) => {
      const activeChat = getChat();
      if (!activeChat || activeChat.id !== chat.id) return;
      if (!bubble) {
        clearTypingIndicator();
        row = document.createElement("article");
        row.className = "message-row assistant";
        row.append(avatarNode(getCharacter(chat.characterId), "message-avatar"));
        const content = document.createElement("div");
        content.className = "message-content";
        bubble = document.createElement("div");
        bubble.className = "message-bubble is-streaming";
        bubbleText = document.createTextNode("");
        bubble.append(bubbleText);
        content.append(bubble);
        row.append(content);
        el.messages.append(row);
      }
      for (const character of text) pendingCharacters.push(character);
      scheduleRenderUpdate();
    };
    render.finish = (text, index, prompt) => new Promise((resolve) => {
      finishState = { text, index, prompt };
      finishResolve = resolve;
      if (pendingCharacters.length) scheduleRenderUpdate();
      else finishRendering();
    });
    return render;
  }
  function createRequestTimeout(controller) {
    let expired = false;
    const timer = window.setTimeout(() => {
      expired = true;
      controller.abort();
    }, 60000);
    return {
      expired: () => expired,
      clear: () => window.clearTimeout(timer)
    };
  }
  function assistantRequestErrorMessage(error, timedOut = false) {
    if (timedOut) return "AI mất quá nhiều thời gian để phản hồi. Hãy thử lại.";
    const message = error && error.message ? error.message : "";
    if (settings.aiProvider !== "gemini" &&
        (error instanceof TypeError || /failed to fetch|network error|connection refused/i.test(message))) {
      return `Không thể kết nối Ollama tại ${getOllamaChatUrl()}. Hãy khởi động Ollama hoặc chọn Gemini Cloud (máy chủ).`;
    }
    return message || (settings.aiProvider === "gemini"
      ? "Không thể kết nối Gemini."
      : "Không thể nhận phản hồi từ Ollama.");
  }
  async function submitMessage(text) {
    if (isSending || (!text.trim() && !attachment)) return;
    clearNotice();
    let chat = getChat();
    if (!chat) chat = createChat();
    const isWelcomeSend = !el.welcome.hidden;
    chat.characterId = characterId;
    const selectedAttachment = attachment;
    const promptText = text.trim() || (selectedAttachment && selectedAttachment.data ? "Hãy xem ảnh đính kèm." : "");
    const userMessage = { role: "user",
      text: selectedAttachment && selectedAttachment.text ? `${promptText}${promptText ? "\n\n" : ""}[Tệp ${selectedAttachment.name}]\n${selectedAttachment.text}` : promptText,
      ...(selectedAttachment && selectedAttachment.data ? { image: selectedAttachment } : {}),
      ...(selectedAttachment ? { attachmentName: selectedAttachment.name } : {}) };
    chat.messages.push(userMessage);
    launchingMessages.add(userMessage);
    window.setTimeout(() => launchingMessages.delete(userMessage), 600);
    if (chat.title === "Đoạn chat mới") chat.title = userMessage.text.replace(/\s+/g, " ").slice(0, 40);
    chat.updatedAt = Date.now();
    attachment = null;
    el.imageInput.value = "";
    renderAttachment();
    el.input.value = ""; el.inputClone.value = "";
    updateSendButtonState();
    persist(STORE.chats, chats);
    if (isWelcomeSend) transitionWelcomeToChat();
    else {
      el.welcome.hidden = true;
      el.chatComposer.hidden = false;
    }
    appendMessage(userMessage, chat.characterId, chat.messages.length - 1,
      previousUserPrompt(chat.messages, chat.messages.length - 1));
    renderHistory();
    isSending = true;
    const controller = new AbortController();
    abortController = controller;
    const timeout = createRequestTimeout(controller);
    $("#chatArea").append(typingIndicator(getCharacter(chat.characterId)));
    setSendingState(true);
    scrollBottom(true);
    const renderStream = createStreamingRenderer(chat);
    try {
      const answer = await requestAssistantResponse(chat, controller.signal, renderStream);
      chat.messages.push({ role: "assistant", text: answer });
      chat.updatedAt = Date.now();
      persist(STORE.chats, chats);
      await renderStream.finish(answer, chat.messages.length - 1, previousUserPrompt(chat.messages, chat.messages.length - 1));
      renderHistory();
    } catch (error) {
      if (error.name === "AbortError" && !timeout.expired()) {
        if (getChat() && getChat().id === chat.id) renderMessages(chat);
        return;
      }
      console.error(`${settings.aiProvider === "gemini" ? "Gemini" : "Ollama"} request failed:`, error);
      showNotice(assistantRequestErrorMessage(error, timeout.expired()), true);
      if (getChat() && getChat().id === chat.id) renderMessages(chat);
    } finally {
      isSending = false;
      clearTypingIndicator();
      timeout.clear();
      if (abortController === controller) abortController = null;
      setSendingState(false);
      el.input.focus();
    }
  }
  function getChatSystemPrompt(chat) {
    let memory = "";
    try { memory = localStorage.getItem(STORE.memory) || ""; }
    catch (error) { console.error("Không thể đọc bộ nhớ dài hạn:", error); }
    return [OUTPUT_QUALITY_RULE, getCharacter(chat.characterId).prompt,
      memory ? `User memory to remember across conversations:\n${memory}` : "",
      LANGUAGE_RULE, CONVERSATION_RULES, REASONING_RULE].filter(Boolean).join("\n\n");
  }
  async function requestAssistantResponse(chat, signal, onToken) {
    if (settings.aiProvider !== "gemini") return requestOllama(chat, signal, onToken);
    const contents = chat.messages.slice(-MAX_CONTEXT_MESSAGES).map((message) => {
      const parts = [{ text: message.text || "" }];
      if (message.image && typeof message.image.data === "string") {
        const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/.exec(message.image.data);
        if (!match) throw new Error("Dữ liệu ảnh không hợp lệ khi gửi tới Gemini.");
        parts.push({ inlineData: { mimeType: match[1], data: match[2].replace(/\s/g, "") } });
      }
      return { role: message.role === "assistant" ? "model" : "user", parts };
    });
    return requestGemini(getChatSystemPrompt(chat), contents, signal, onToken, webSearchEnabled);
  }
  async function requestGeminiThroughServer(systemPrompt, contents, signal, onToken, enableWebSearch = false) {
    if (window.location.protocol === "file:") {
      throw new Error("Hãy chạy npm start và mở http://127.0.0.1:3000 để dùng Gemini.");
    }
    const url = new URL("/api/gemini", window.location.origin);
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          enableWebSearch
        }),
        signal
      });
    } catch (error) {
      if (error && error.name === "AbortError") throw error;
      throw error instanceof Error ? error : new Error(String(error));
    }
    if (!response.ok) {
      let payload;
      try { payload = await response.json(); }
      catch (error) { payload = null; }
      const detail = payload && payload.error ? payload.error : {};
      const message = typeof detail === "string" ? detail
        : typeof detail.message === "string" ? detail.message : `Gemini trả về lỗi HTTP ${response.status}.`;
      const requestError = new Error(message);
      requestError.status = response.status;
      requestError.code = typeof detail.status === "string" ? detail.status : "";
      throw requestError;
    }
    if (!response.body || typeof response.body.getReader !== "function") {
      throw new Error("Trình duyệt không hỗ trợ đọc phản hồi Gemini theo luồng.");
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let eventData = [];
    let answer = "";
    const sources = new Set();
    const processEvent = () => {
      if (!eventData.length) return;
      const raw = eventData.join("\n");
      eventData = [];
      if (raw === "[DONE]") return;
      let payload;
      try { payload = JSON.parse(raw); }
      catch (error) { throw new Error("Gemini trả về dữ liệu streaming không hợp lệ."); }
      if (payload.error) {
        const requestError = new Error(typeof payload.error === "string"
          ? payload.error : payload.error.message || "Gemini trả về lỗi khi streaming.");
        requestError.status = payload.error.code || 0;
        requestError.code = payload.error.status || "";
        throw requestError;
      }
      const candidate = payload.candidates && payload.candidates[0];
      const parts = candidate && candidate.content && candidate.content.parts;
      if (Array.isArray(parts)) parts.forEach((part) => {
        if (typeof part.text !== "string") return;
        answer += part.text;
        if (typeof onToken === "function") onToken(part.text);
      });
      const groundingChunks = candidate && candidate.groundingMetadata
        && candidate.groundingMetadata.groundingChunks;
      if (Array.isArray(groundingChunks)) groundingChunks.forEach((chunk) => {
        const uri = chunk && chunk.web && chunk.web.uri;
        if (typeof uri === "string" && /^https?:\/\//i.test(uri)) sources.add(uri);
      });
    };
    const processLine = (line) => {
      if (!line) { processEvent(); return; }
      if (line.startsWith("data:")) eventData.push(line.slice(5).replace(/^\s/, ""));
    };
    while (true) {
      const result = await reader.read();
      buffer += decoder.decode(result.value, { stream: !result.done });
      const lines = buffer.split("\n");
      buffer = lines.pop();
      lines.forEach((line) => processLine(line.replace(/\r$/, "")));
      if (result.done) break;
    }
    if (buffer) processLine(buffer.replace(/\r$/, ""));
    processEvent();
    if (!answer.trim()) throw new Error("Gemini không trả về nội dung.");
    if (sources.size) {
      const citationText = `\n\n**Nguồn tham khảo**\n${Array.from(sources).slice(0, 5).map((url) => `- ${url}`).join("\n")}`;
      answer += citationText;
      if (typeof onToken === "function") onToken(citationText);
    }
    return answer.trim();
  }
  async function requestGemini(systemPrompt, contents, signal, onToken, enableWebSearch = false) {
    return requestGeminiThroughServer(systemPrompt, contents, signal, onToken, enableWebSearch);
  }
  async function requestOllama(chat, signal, onToken) {
    const recent = chat.messages.slice(-MAX_CONTEXT_MESSAGES).map((message) => ({
      role: message.role,
      content: message.text,
      ...(message.image ? { images: [message.image.data] } : {})
    }));
    let response;
    const systemPrompt = getChatSystemPrompt(chat);
    try {
      response = await fetch(getOllamaChatUrl(), {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: settings.model,
          stream: true,
          keep_alive: "30m",
          options: { temperature: 0.45, top_p: 0.85, top_k: 30, repeat_penalty: 1.2, num_ctx: 2048 },
          messages: [{ role: "system", content: systemPrompt }, ...recent]
        }), signal
      });
    } catch (error) {
      if (error && error.name === "AbortError") throw error;
      throw error instanceof Error ? error : new Error(String(error));
    }
    if (!response.ok) {
      let data;
      try { data = await response.json(); }
      catch (error) { throw new Error(`Ollama trả về lỗi HTTP ${response.status}.`); }
      throw new Error(data.error || `Ollama trả về lỗi HTTP ${response.status}.`);
    }
    if (!response.body || typeof response.body.getReader !== "function") {
      throw new Error("Trình duyệt không hỗ trợ đọc phản hồi Ollama theo luồng.");
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let answer = "";
    const processLine = (line) => {
      if (!line.trim()) return;
      let data;
      try { data = JSON.parse(line); }
      catch (error) { throw new Error("Ollama trả về dữ liệu streaming không hợp lệ."); }
      if (data.error) throw new Error(data.error);
      const content = data.message && typeof data.message.content === "string" ? data.message.content : "";
      if (content) {
        answer += content;
        if (typeof onToken === "function") onToken(content);
      }
    };
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      const lines = buffer.split("\n");
      buffer = lines.pop();
      lines.forEach(processLine);
      if (done) break;
    }
    if (buffer.trim()) processLine(buffer);
    if (!answer.trim()) throw new Error("Ollama không trả về nội dung. Kiểm tra model đã được tải xuống chưa.");
    return answer.trim();
  }
  function studyLanguage(text) {
    return /[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i.test(text)
      || /\b(tôi|mình|bạn|cậu|tớ|không|được|với|nhé|nào|là|và|của)\b/i.test(text) ? "vi" : "en";
  }
  function saveMessageAsNote(text, language) {
    try {
      const current = localStorage.getItem(STORE.notes) || "";
      const timestamp = new Date().toLocaleString();
      const entry = `--- ${timestamp} ---\n${text}`;
      localStorage.setItem(STORE.notes, current ? `${current}\n\n${entry}` : entry);
      showNotice(language === "vi" ? "Đã lưu câu trả lời vào Ghi chú." : "Saved answer to Notes.");
    } catch (error) {
      console.error("Không thể lưu câu trả lời vào ghi chú:", error);
      showNotice(language === "vi" ? "Không thể lưu câu trả lời vào Ghi chú." : "Could not save the answer to Notes.", true);
    }
  }
  function setStudyButtonsDisabled(buttons, disabled) {
    buttons.forEach((button) => { button.disabled = disabled; });
  }
  function showStudyModal(title, language) {
    el.studyModalTitle.textContent = title;
    el.studyModalStatus.textContent = "";
    el.studyModalContent.replaceChildren();
    showAnimatedPanel(el.studyModal);
    $("#closeStudyModalButton").focus();
    $("#closeStudyModalFooter").textContent = language === "vi" ? "Đóng" : "Close";
  }
  async function generateStudyAid(button, buttons, sourceText, language) {
    showStudyModal(language === "vi" ? "Thẻ ghi nhớ" : "Flashcards", language);
    const status = document.createElement("p");
    status.className = "study-status";
    status.textContent = language === "vi" ? "Đang tạo thẻ ghi nhớ..." : "Creating flashcards...";
    el.studyModalContent.append(status);
    setStudyButtonsDisabled(buttons, true);
    try {
      const result = await requestStudyJson("flashcards", sourceText, language);
      if (!el.studyModalContent.isConnected) return;
      el.studyModalContent.replaceChildren();
      renderFlashcards(el.studyModalContent, result.cards, language);
    } catch (error) {
      console.error("Không thể tạo thẻ ghi nhớ:", error);
      status.classList.add("study-error");
      status.textContent = error.message || (language === "vi" ? "Không thể tạo nội dung học tập." : "Could not create study material.");
    } finally {
      if (button.isConnected) setStudyButtonsDisabled(buttons, false);
    }
  }
  async function requestStudyJson(type, sourceText, language, signal) {
    const instructions = {
      video: `Tạo giáo án video đúng 5 cảnh theo thứ tự: (1) ví dụ thực tế gần gũi, (2) khái niệm cốt lõi, (3) chứng minh và thiết lập công thức từng bước, (4) hệ thống kiến thức/công thức liên quan, (5) bài tập cơ bản có lời giải chi tiết. Mỗi cảnh phải có đủ title, formula (LaTeX hoặc chuỗi rỗng), diagramType:"board", subtitle, narration, boardLines (mảng 2–5 dòng ngắn), duration (8 giây). Trả duy nhất JSON hợp lệ, không markdown, theo mẫu {"title":"...","scenes":[{"title":"Ví dụ thực tế","formula":"$v=\\\\frac{s}{t}$","diagramType":"board","subtitle":"...","narration":"Lời giảng nói tự nhiên, ấm áp, tối đa hai câu ngắn.","boardLines":["Ý chính ngắn","$v=\\\\frac{s}{t}$"],"duration":8}]}. Viết narration như thầy cô đang giảng trực tiếp, giải thích rõ ý; không đọc mã LaTeX thành tiếng. Board chỉ có chữ và công thức sạch, không yêu cầu đồ thị, biểu đồ hay hình minh họa rối mắt. Dùng ${language === "vi" ? "tiếng Việt" : "tiếng Anh"} tự nhiên.`,
      flashcards: `Tạo 6 thẻ ghi nhớ để ôn nội dung bên dưới. Chỉ trả JSON hợp lệ, không dùng markdown, theo mẫu {"cards":[{"front":"...","back":"..."}]}. Mặt trước là câu hỏi hoặc khái niệm ngắn; mặt sau là lời giải thích chính xác, súc tích. Dùng ${language === "vi" ? "tiếng Việt tự nhiên" : "natural English"}.`
    };
    let content = "";
    if (settings.aiProvider === "gemini") {
      try {
        content = await requestGemini(instructions[type], [
          { role: "user", parts: [{ text: String(sourceText).slice(0, 12000) }] }
        ], signal);
      } catch (error) {
        if (type === "video" && !(signal && signal.aborted)) return createFallbackLesson(sourceText, error);
        throw error;
      }
    } else {
      let response;
      try {
        response = await fetch(getOllamaChatUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: type === "video" ? "gemma3:4b" : settings.model,
            stream: false,
            options: { temperature: 0.35, top_p: 0.9, repeat_penalty: 1.1, num_ctx: 2048 },
            messages: [
              { role: "system", content: instructions[type] },
              { role: "user", content: String(sourceText).slice(0, 12000) }
            ]
          }),
          signal
        });
      } catch (error) {
        if (type === "video" && !(signal && signal.aborted)) return createFallbackLesson(sourceText, error);
        throw error;
      }
      if (!response.ok) {
        const error = new Error(`Ollama trả về lỗi HTTP ${response.status}.`);
        if (type === "video") return createFallbackLesson(sourceText, error);
        throw error;
      }
      let payload;
      try { payload = await response.json(); }
      catch (error) {
        console.error("Không thể đọc phản hồi JSON từ Ollama:", error);
        if (type === "video") return createFallbackLesson(sourceText, error);
        throw new Error(`Ollama trả về phản hồi không hợp lệ (HTTP ${response.status}).`);
      }
      content = payload && payload.message && typeof payload.message.content === "string"
        ? payload.message.content.trim() : "";
    }
    if (type === "video") {
      if (!content) return createFallbackLesson(sourceText, new Error("Ollama không trả về nội dung kịch bản."));
      try {
        return validateLesson(parseVideoLesson(content));
      } catch (error) {
        return createFallbackLesson(sourceText, error);
      }
    }
    if (!content) throw new Error("Ollama không trả về nội dung JSON.");
    const parsed = parseStudyJson(content);
    return validateFlashcards(parsed);
  }
  function parseVideoLesson(content) {
    const start = content.indexOf("[");
    const end = content.lastIndexOf("]");
    if (start < 0 || end <= start) throw new Error("Ollama không trả về mảng cảnh JSON.");
    const scenes = JSON.parse(content.slice(start, end + 1));
    if (!Array.isArray(scenes) || !scenes.length) throw new Error("Kịch bản video không có cảnh nào.");
    let title = "Bài giảng";
    const titleMatch = content.slice(0, start).match(/"title"\s*:\s*("(?:\\.|[^"\\])*")/);
    if (titleMatch) {
      try { title = JSON.parse(titleMatch[1]); }
      catch (error) { console.warn("Tiêu đề kịch bản video không hợp lệ; dùng tiêu đề mặc định.", error); }
    }
    return { title, scenes };
  }
  function createFallbackLesson(sourceText, reason) {
    if (reason) console.warn("Dùng cảnh video dự phòng vì kịch bản Ollama không hợp lệ:", reason);
    const source = String(sourceText || "");
    const mathSource = source.replace(/```[\s\S]*?```/g, " ");
    const formulaPattern = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|(?<!\\)\$(?!\$)[^\n$]+?\$)/g;
    const formulas = (mathSource.match(formulaPattern) || []).map((formula) => formula
      .replace(/^\$\$|\$\$$/g, "")
      .replace(/^\$|\$$/g, "")
      .replace(/^\\\[|\\\]$/g, "")
      .replace(/^\\\(|\\\)$/g, "")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, (_, value) => `_{${value.trim()}}`)
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, (_, value) => `^{${value.trim()}}`)
      .replace(/\s+/g, " ").trim())
      .filter(Boolean);
    if (!formulas.length) {
      const bareFormulas = mathSource.match(/\b[A-Za-z][A-Za-z0-9]*(?:[_^][A-Za-z0-9{}]+)?\s*=\s*[^.!?\n;]{1,48}/g) || [];
      formulas.push(...bareFormulas.map((formula) => formula.trim()));
    }

    const plain = source
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/^\s{0,3}#{1,6}\s*/gm, "")
      .replace(/\\(?:\[|\]|\(|\))/g, "")
      .replace(/\$\$?([^$]+)\$\$?/g, "$1")
      .replace(/[*_`>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "Bài học gồm các ý chính cần ghi nhớ.";
    const sentences = (plain.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
      .map((sentence) => sentence.trim()).filter(Boolean);
    let units = sentences;
    if (units.length < 4) units = sentences.flatMap((sentence) => sentence.split(/[,;:]\s+/).map((part) => part.trim()).filter(Boolean));

    let segments = [];
    if (units.length >= 4) {
      const selected = units.slice(0, 10);
      const sceneCount = 5;
      let cursor = 0;
      for (let index = 0; index < sceneCount; index += 1) {
        const remaining = selected.length - cursor;
        const groupsLeft = sceneCount - index;
        const size = Math.min(2, Math.ceil(remaining / groupsLeft));
        segments.push(selected.slice(cursor, cursor + size).join(" "));
        cursor += size;
      }
    } else {
      const words = plain.split(/\s+/);
      const sceneCount = 5;
      const chunkSize = Math.max(1, Math.ceil(words.length / sceneCount));
      for (let index = 0; index < sceneCount; index += 1) {
        segments.push(words.slice(index * chunkSize, (index + 1) * chunkSize).join(" "));
      }
    }
    segments = segments.map((segment) => segment.trim()).filter(Boolean);
    while (segments.length < 5) segments.push(segments[segments.length - 1] || plain);
    const stageTitles = ["Ví dụ thực tế", "Khái niệm cốt lõi", "Thiết lập công thức", "Hệ thống kiến thức", "Bài tập có lời giải"];
    const scenes = segments.slice(0, 5).map((subtitle, index) => {
      const finishedSubtitle = /[.!?…]$/.test(subtitle) ? subtitle : `${subtitle}.`;
      const formula = formulas[index] || formulas[formulas.length - 1] || "";
      return {
        title: stageTitles[index],
        formula,
        diagramType: "board",
        subtitle: finishedSubtitle,
        narration: finishedSubtitle,
        boardLines: [finishedSubtitle, formula].filter(Boolean),
        duration: 8
      };
    });
    return validateLesson({ title: "Bài giảng tóm tắt", scenes });
  }
  function parseStudyJson(content) {
    const unfenced = content.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error("Ollama không trả về JSON hợp lệ.");
    try { return JSON.parse(unfenced.slice(start, end + 1)); }
    catch (error) {
      console.error("Không thể đọc JSON do Ollama tạo:", error);
      throw new Error("JSON từ Ollama không hợp lệ. Hãy thử tạo lại.");
    }
  }
  function validateLesson(data) {
    if (!data || !Array.isArray(data.scenes) || data.scenes.length !== 5) {
      throw new Error("Giáo án video cần đủ 5 bước. Hãy thử tạo lại.");
    }
    const scenes = data.scenes.map((scene, index) => {
      if (!scene || typeof scene !== "object") throw new Error(`Cảnh ${index + 1} không hợp lệ.`);
      const title = typeof scene.title === "string" ? scene.title.trim() : "";
      const formula = typeof scene.formula === "string" ? scene.formula.trim() : "";
      const rawDiagramType = scene.diagramType || scene.visualType || "board";
      const diagramType = typeof rawDiagramType === "string" ? rawDiagramType.trim().toLowerCase() : "board";
      const subtitle = typeof scene.subtitle === "string" ? scene.subtitle.trim() : "";
      const narration = typeof scene.narration === "string" && scene.narration.trim()
        ? scene.narration.trim() : subtitle;
      const boardLines = Array.isArray(scene.boardLines)
        ? scene.boardLines.filter((line) => typeof line === "string" && line.trim()).map((line) => line.trim()).slice(0, 5)
        : [subtitle, formula].filter(Boolean);
      const duration = Number(scene.duration);
      if (!title || !diagramType || !subtitle || !narration || !boardLines.length) throw new Error(`Cảnh ${index + 1} thiếu nội dung.`);
      if (diagramType !== "board") {
        throw new Error(`Loại hình minh họa ở cảnh ${index + 1} không hợp lệ.`);
      }
      return {
        title, formula, diagramType, subtitle, narration, boardLines,
        duration: Number.isFinite(duration) ? Math.min(10, Math.max(3, duration)) : 8
      };
    });
    return { title: typeof data.title === "string" && data.title.trim() ? data.title.trim() : "Bài giảng", scenes };
  }
  function validateFlashcards(data) {
    if (!data || !Array.isArray(data.cards) || data.cards.length < 3 || data.cards.length > 10) {
      throw new Error("Bộ thẻ cần có từ 3 đến 10 thẻ. Hãy thử tạo lại.");
    }
    const cards = data.cards.map((card, index) => {
      if (!card || typeof card.front !== "string" || typeof card.back !== "string" || !card.front.trim() || !card.back.trim()) {
        throw new Error(`Thẻ ${index + 1} không hợp lệ.`);
      }
      return { front: card.front.trim(), back: card.back.trim() };
    });
    return { cards };
  }
  function renderFlashcards(output, cards, language) {
    const list = document.createElement("div");
    list.className = "flashcard-list";
    cards.forEach((card) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "flashcard";
      button.setAttribute("aria-pressed", "false");
      const label = document.createElement("span");
      label.className = "flashcard-label";
      const text = document.createElement("span");
      let showingBack = false;
      const update = () => {
        label.textContent = showingBack
          ? (language === "vi" ? "MẶT SAU" : "ANSWER")
          : (language === "vi" ? "MẶT TRƯỚC" : "QUESTION");
        text.textContent = showingBack ? card.back : card.front;
        button.setAttribute("aria-pressed", String(showingBack));
      };
      button.addEventListener("click", () => {
        if (button.classList.contains("is-flipping")) return;
        button.classList.add("is-flipping");
        window.setTimeout(() => {
          showingBack = !showingBack;
          update();
          button.classList.remove("is-flipping");
        }, 120);
      });
      button.append(label, text);
      update();
      list.append(button);
    });
    output.append(list);
    renderMath(list);
  }
  function splitLectureNarration(text) {
    const narration = String(text || "").replace(/\s+/g, " ").trim();
    return (narration.match(/[^.!?…]+(?:[.!?…]+|$)/g) || [narration])
      .map((sentence) => sentence.trim()).filter(Boolean).flatMap((sentence) => {
        if (sentence.length <= 82) return [sentence];
        const chunks = [];
        let chunk = "";
        sentence.split(/\s+/).forEach((word) => {
          if (chunk && `${chunk} ${word}`.length > 82) {
            chunks.push(chunk);
            chunk = word;
          } else chunk = chunk ? `${chunk} ${word}` : word;
        });
        if (chunk) chunks.push(chunk);
        return chunks;
      });
  }
  function formatLectureBoardText(text) {
    const greek = {
      alpha: "α", beta: "β", gamma: "γ", Delta: "Δ", delta: "δ",
      Omega: "Ω", omega: "ω", pi: "π", theta: "θ", mu: "μ", rho: "ρ",
      cdot: "·", times: "×", to: "→", rightarrow: "→", leq: "≤", geq: "≥"
    };
    const subscripts = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", a: "ₐ", b: "ᵇ", e: "ₑ", i: "ᵢ", n: "ₙ", r: "ᵣ", t: "ₜ", x: "ₓ" };
    const superscripts = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻" };
    const mapNotation = (value, map) => Array.from(value).map((character) => map[character] || character).join("");
    return String(text || "")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, (_, value) => `_{${value.trim()}}`)
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, (_, value) => `^{${value.trim()}}`)
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/([A-Za-z0-9])\s*\*\s*([A-Za-z0-9])/g, "$1 × $2")
      .replace(/\$\$?|\\\(|\\\)|\\\[|\\\]/g, "")
      .replace(/\\ce\{([^{}]*)\}/g, "$1")
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)")
      .replace(/\\sqrt\{([^{}]+)\}/g, "√($1)")
      .replace(/\\vec\{([^{}]+)\}/g, "$1⃗")
      .replace(/\\([A-Za-z]+)/g, (_, command) => greek[command] || command)
      .replace(/_\{([^{}]+)\}|_([A-Za-z0-9]+)/g, (_, grouped, simple) => mapNotation(grouped || simple, subscripts))
      .replace(/\^\{([^{}]+)\}|\^([A-Za-z0-9]+)/g, (_, grouped, simple) => mapNotation(grouped || simple, superscripts))
      .replace(/([A-Za-z])(\d+)/g, (_, base, digits) => `${base}${mapNotation(digits, subscripts)}`)
      .replace(/[{}]/g, "")
      .replace(/\\/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function initializeHtmlLecturePlayer(player, lesson, character, language) {
    const status = player.querySelector(".lecture-status");
    const frame = player.querySelector(".lecture-frame");
    const slide = player.querySelector(".lecture-slide");
    const heading = player.querySelector(".lecture-board-heading");
    const title = player.querySelector(".lecture-step-title");
    const lines = player.querySelector(".lecture-board-lines");
    const narrationBox = player.querySelector(".lecture-narration");
    const narrationLabel = player.querySelector(".lecture-narration-label");
    const narrationText = player.querySelector(".lecture-narration-text");
    const speaker = player.querySelector(".lecture-speaker-avatar");
    const playButton = player.querySelector(".lecture-play");
    const seek = player.querySelector(".lecture-seek");
    const timeLabel = player.querySelector(".lecture-time");
    const muteButton = player.querySelector(".lecture-mute");
    const volumeSlider = player.querySelector(".lecture-volume");
    const previousButton = player.querySelector(".lecture-previous");
    const nextButton = player.querySelector(".lecture-next");
    const fullscreenButton = player.querySelector(".lecture-fullscreen");
    const scenes = lesson.scenes;
    const durations = scenes.map((scene) => scene.duration);
    const total = durations.reduce((sum, duration) => sum + duration, 0);
    const shortName = { nijika: "Nijika", bocchi: "Bocchi", ryo: "Ryo", kita: "Kita" }[character.id] || character.name;
    const avatar = document.createElement("img");
    avatar.alt = character.name;
    avatar.src = getAvatarUrl(character.id, avatarImages.get(character.id) || DEFAULT_AVATARS[character.id]);
    avatar.onerror = () => { avatar.src = DEFAULT_AVATARS[character.id]; };
    speaker.append(avatar);
    player.style.setProperty("--character-color", character.color);
    let elapsed = 0;
    let playing = false;
    let frameId = 0;
    let lastFrameTime = 0;
    let currentScene = -1;
    let voiceController = null;
    let voiceMuted = false;
    let voiceVolume = Number(volumeSlider.value);
    player.dataset.state = "ready";

    const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
    function findScene(time) {
      let start = 0;
      for (let index = 0; index < scenes.length; index += 1) {
        const end = start + durations[index];
        if (time < end || index === scenes.length - 1) {
          return { index, start, end, progress: Math.max(0, Math.min(1, (time - start) / durations[index])) };
        }
        start = end;
      }
      return { index: scenes.length - 1, start: total - durations[durations.length - 1], end: total, progress: 1 };
    }
    function stopVoice() {
      if (voiceController) {
        voiceController.abort();
        voiceController = null;
      }
      if (activeVoiceAudio && activeVoiceCharacterId === character.id) stopCurrentVoice();
      speaker.classList.remove("is-speaking");
    }
    function startVoice(scene) {
      stopVoice();
      if (!voiceEnabled || !scene.narration) return;
      const controller = new AbortController();
      voiceController = controller;
      playCharacterLectureVoice(scene.narration, character.id, {
        signal: controller.signal,
        volume: voiceVolume,
        muted: voiceMuted,
        avatar: speaker
      }).then((audio) => {
        if (controller.signal.aborted || !playing || voiceController !== controller) {
          if (audio && activeVoiceAudio === audio) stopCurrentVoice();
          return;
        }
        voiceController = null;
        if (audio) {
          audio.volume = voiceVolume;
          audio.muted = voiceMuted;
          speaker.classList.add("is-speaking");
          audio.addEventListener("ended", () => speaker.classList.remove("is-speaking"), { once: true });
        }
      }).catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Không thể phát lời giảng bằng giọng nhân vật:", error);
        status.textContent = language === "vi" ? "Không thể phát giọng nhân vật." : "Could not play the character voice.";
      });
    }
    const voicePlaybackController = { resume: () => { if (playing) startVoice(scenes[currentScene]); } };
    function renderScene(index) {
      const scene = scenes[index];
      currentScene = index;
      heading.textContent = lesson.title;
      title.textContent = `${String(index + 1).padStart(2, "0")} / 05 · ${scene.title}`;
      lines.replaceChildren();
      const boardLines = (scene.boardLines.length ? scene.boardLines : [scene.formula || scene.subtitle]).slice(0, 5);
      boardLines.forEach((value) => {
        const line = document.createElement("div");
        line.className = "lecture-board-line";
        line.innerHTML = renderMarkdown(value);
        lines.append(line);
        renderMath(line);
      });
      narrationBox.hidden = false;
      narrationLabel.textContent = language === "vi" ? `${shortName} đang giảng:` : `${shortName} is teaching:`;
      narrationText.textContent = scene.narration || scene.subtitle;
      narrationText.classList.remove("is-visible");
      void narrationText.offsetWidth;
      narrationText.classList.add("is-visible");
      slide.classList.remove("is-entering");
      void slide.offsetWidth;
      slide.classList.add("is-entering");
      previousButton.disabled = index === 0;
      nextButton.disabled = index === scenes.length - 1;
    }
    function renderAt(time) {
      elapsed = Math.max(0, Math.min(total, time));
      const current = findScene(elapsed);
      if (current.index !== currentScene) {
        renderScene(current.index);
        if (playing) startVoice(scenes[current.index]);
      }
      seek.value = String(Math.round(elapsed / total * 1000));
      timeLabel.textContent = `${formatTime(elapsed)} / ${formatTime(total)}`;
      return current;
    }
    function finish() {
      playing = false;
      stopVoice();
      elapsed = total;
      renderAt(elapsed);
      setButtonIcon(playButton, "play");
      playButton.setAttribute("aria-label", language === "vi" ? "Phát lại" : "Replay");
      if (activeLectureVoiceController === voicePlaybackController) activeLectureVoiceController = null;
    }
    function tick(now) {
      if (!playing) return;
      if (lastFrameTime) elapsed += Math.max(0, (now - lastFrameTime) / 1000);
      lastFrameTime = now;
      if (elapsed >= total) { finish(); return; }
      renderAt(elapsed);
      frameId = requestAnimationFrame(tick);
    }
    function play() {
      if (elapsed >= total) elapsed = 0;
      const previousScene = currentScene;
      playing = true;
      lastFrameTime = 0;
      activeLectureVoiceController = voicePlaybackController;
      renderAt(elapsed);
      if (currentScene === previousScene) startVoice(scenes[currentScene]);
      setButtonIcon(playButton, "pause");
      playButton.setAttribute("aria-label", language === "vi" ? "Tạm dừng" : "Pause");
      frameId = requestAnimationFrame(tick);
    }
    function pause() {
      playing = false;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      stopVoice();
      setButtonIcon(playButton, "play");
      playButton.setAttribute("aria-label", language === "vi" ? "Phát" : "Play");
      if (activeLectureVoiceController === voicePlaybackController) activeLectureVoiceController = null;
    }
    playButton.replaceChildren(iconSvg("play"));
    playButton.addEventListener("click", () => { if (playing) pause(); else play(); });
    seek.addEventListener("input", () => {
      renderAt(total * Number(seek.value) / 1000);
    });
    previousButton.addEventListener("click", () => {
      const current = findScene(elapsed);
      renderAt(current.index > 0 ? findScene(Math.max(0, current.start - 0.01)).start : 0);
    });
    nextButton.addEventListener("click", () => {
      const current = findScene(elapsed);
      if (current.index < scenes.length - 1) renderAt(current.end);
    });
    muteButton.replaceChildren(iconSvg("volume"));
    muteButton.addEventListener("click", () => {
      voiceMuted = !voiceMuted;
      muteButton.setAttribute("aria-pressed", String(voiceMuted));
      muteButton.replaceChildren(iconSvg(voiceMuted ? "volumeMuted" : "volume"));
      if (activeVoiceAudio && activeVoiceCharacterId === character.id) activeVoiceAudio.muted = voiceMuted;
    });
    volumeSlider.addEventListener("input", () => {
      voiceVolume = Number(volumeSlider.value);
      if (activeVoiceAudio && activeVoiceCharacterId === character.id) activeVoiceAudio.volume = voiceVolume;
    });
    fullscreenButton.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await player.requestFullscreen();
      } catch (error) {
        console.error("Không thể bật toàn màn hình:", error);
        status.textContent = error.message || (language === "vi" ? "Không thể bật toàn màn hình." : "Could not enter fullscreen.");
      }
    });
    player._cleanup = pause;
    player._play = play;
    player._pause = pause;
    frame.setAttribute("aria-label", lesson.title);
    status.textContent = language === "vi" ? "Bài giảng gồm 5 slide đã sẵn sàng." : "The five-slide lesson is ready.";
    renderAt(0);
    play();
  }
  function initializeLecturePlayer(player, lesson, character, language) {
    const canvas = player.querySelector(".lecture-canvas");
    const WIDTH = 960;
    const HEIGHT = 540;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Trình duyệt không hỗ trợ Canvas 2D.");
    const status = player.querySelector(".lecture-status");
    const playButton = player.querySelector(".lecture-play");
    const seek = player.querySelector(".lecture-seek");
    const timeLabel = player.querySelector(".lecture-time");
    const muteButton = player.querySelector(".lecture-mute");
    const volumeSlider = player.querySelector(".lecture-volume");
    const ccButton = player.querySelector(".lecture-cc");
    const narrationBox = player.querySelector(".lecture-narration");
    const narrationLabel = player.querySelector(".lecture-narration-label");
    const narrationText = player.querySelector(".lecture-narration-text");
    const downloadButton = player.querySelector(".lecture-download");
    const fullscreenButton = player.querySelector(".lecture-fullscreen");
    const scenes = lesson.scenes;
    const total = scenes.reduce((sum, scene) => sum + scene.duration, 0);
    const avatar = new Image();
    const customAvatar = avatarImages.get(character.id);
    const defaultAvatar = DEFAULT_AVATARS[character.id];
    let usingDefaultAvatar = !customAvatar;
    let avatarFailed = false;
    let elapsed = 0;
    let playing = false;
    let voiceAudio = null;
    let voiceRequestController = null;
    let voiceRequestSequence = 0;
    let voiceSceneIndex = -1;
    let voiceVolume = Number(volumeSlider.value);
    let voiceMuted = false;
    let captionsEnabled = true;
    let narrationSceneIndex = -1;
    let narrationSentenceIndex = -1;
    let lastFrameTime = 0;
    let frameId = 0;
    let frameIntervals = [];
    let measuredFrameRate = 60;
    let recording = null;
    let recordingStream = null;
    let discardRecording = false;
    let downloadUrl = "";
    player.style.setProperty("--character-color", character.color);
    function syncLectureVoice() {
      if (!playing) return;
      const current = sceneAt(elapsed);
      if (current.index !== voiceSceneIndex) {
        startLectureNarration(current.scene, current.index);
        return;
      }
      if (voiceAudio && activeVoiceAudio === voiceAudio && voiceAudio.paused && !voiceAudio.ended) {
        voiceAudio = resumeCharacterVoice(character.id, voiceAudio, { volume: voiceVolume, muted: voiceMuted });
      } else if ((!voiceAudio || activeVoiceAudio !== voiceAudio || voiceAudio.ended) && !voiceRequestController) {
        startLectureNarration(current.scene, current.index);
      }
    }
    function pauseLectureVoice() {
      if (voiceRequestController) {
        voiceRequestSequence += 1;
        voiceRequestController.abort();
        voiceRequestController = null;
        if (!voiceAudio) voiceSceneIndex = -1;
      }
      if (voiceAudio && activeVoiceAudio === voiceAudio) voiceAudio.pause();
    }
    const lectureVoiceController = { resume: () => { if (playing) syncLectureVoice(); } };
    avatar.onload = drawFrame;
    avatar.onerror = () => {
      if (!usingDefaultAvatar) {
        usingDefaultAvatar = true;
        avatar.src = defaultAvatar;
      } else {
        avatarFailed = true;
        drawFrame();
      }
    };
    avatar.src = customAvatar ? getAvatarUrl(character.id, customAvatar) : defaultAvatar;
    const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
    function sceneAt(time) {
      let start = 0;
      for (let index = 0; index < scenes.length; index += 1) {
        const end = start + scenes[index].duration;
        if (time < end || index === scenes.length - 1) {
          return { index, scene: scenes[index], start, progress: Math.max(0, Math.min(1, (time - start) / scenes[index].duration)) };
        }
        start = end;
      }
      return { index: 0, scene: scenes[0], start: 0, progress: 0 };
    }
    function startLectureNarration(scene, index) {
      if (!playing || voiceSceneIndex === index) return;
      if (voiceRequestController) voiceRequestController.abort();
      const requestController = new AbortController();
      const sequence = ++voiceRequestSequence;
      voiceRequestController = requestController;
      voiceSceneIndex = index;
      voiceAudio = null;
      playCharacterLectureVoice(scene.narration, character.id, {
        signal: requestController.signal,
        volume: voiceVolume,
        muted: voiceMuted
      }).then((audio) => {
        if (sequence !== voiceRequestSequence) {
          if (audio && activeVoiceAudio === audio) stopCurrentVoice();
          return;
        }
        voiceRequestController = null;
        if (!playing || sceneAt(elapsed).index !== index) {
          if (audio && activeVoiceAudio === audio) stopCurrentVoice();
          return;
        }
        voiceAudio = audio;
        if (audio) {
          audio.volume = voiceVolume;
          audio.muted = voiceMuted;
        }
      }).catch((error) => {
        if (sequence !== voiceRequestSequence) return;
        voiceRequestController = null;
        console.error("Không thể phát lời giảng của nhân vật:", error);
        status.textContent = language === "vi" ? "Không thể phát lời giảng bằng giọng nhân vật." : "Could not play the character's lecture voice.";
      });
    }
    function updateLectureNarration(scene, index, progress) {
      narrationBox.hidden = !captionsEnabled;
      if (!captionsEnabled) return;
      const sentences = splitLectureNarration(scene.narration || scene.subtitle);
      const visibleIndex = Math.min(sentences.length - 1, Math.floor(progress * sentences.length));
      const sentenceIndex = Math.max(0, visibleIndex);
      const shortName = { nijika: "Nijika", bocchi: "Bocchi", ryo: "Ryo", kita: "Kita" }[character.id] || character.name;
      narrationLabel.textContent = `${shortName} đang giảng:`;
      if (narrationSceneIndex !== index || narrationSentenceIndex !== sentenceIndex) {
        narrationSceneIndex = index;
        narrationSentenceIndex = sentenceIndex;
        narrationText.textContent = sentences[sentenceIndex] || scene.subtitle;
        narrationText.classList.remove("is-visible");
        void narrationText.offsetWidth;
        narrationText.classList.add("is-visible");
      }
    }
    function easeOutCubic(value) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, value)), 3); }
    function drawDiagram(scene, progress, color, time) {
      const kind = scene.diagramType.toLowerCase();
      const baseY = 410;
      const sceneAlpha = context.globalAlpha;
      context.save();
      context.globalAlpha = sceneAlpha * Math.min(1, progress * 1.5);
      context.lineWidth = 3;
      context.strokeStyle = color;
      context.fillStyle = color;
      context.shadowColor = color;
      context.shadowBlur = 12;
      if (/motion|movement|chuyển động|chất điểm|vận tốc|gia tốc/.test(kind)) {
        context.strokeStyle = "#55585c";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(145, 385);
        context.lineTo(815, 385);
        context.stroke();
        for (let mark = 0; mark <= 6; mark += 1) {
          const x = 155 + mark * 105;
          context.beginPath();
          context.moveTo(x, 378);
          context.lineTo(x, 392);
          context.stroke();
        }
        const x = 155 + 650 * easeOutCubic(progress);
        context.beginPath();
        context.moveTo(Math.max(155, x - 65), 385);
        context.lineTo(x, 385);
        context.strokeStyle = "#4da6ff";
        context.lineWidth = 5;
        context.stroke();
        context.beginPath();
        context.arc(x, 385, 11, 0, Math.PI * 2);
        context.fillStyle = "#f6c445";
        context.fill();
      } else if (/circuit|mạch điện|electron/.test(kind)) {
        context.strokeStyle = "#4da6ff";
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(255, 350);
        context.lineTo(700, 350);
        context.lineTo(700, 430);
        context.lineTo(255, 430);
        context.lineTo(255, 350);
        context.stroke();
        context.strokeStyle = "#f6c445";
        context.lineWidth = 5;
        context.beginPath();
        context.moveTo(255, 390);
        context.lineTo(255, 350);
        context.moveTo(242, 382);
        context.lineTo(268, 382);
        context.stroke();
        context.beginPath();
        context.arc(700, 390, 24, 0, Math.PI * 2);
        context.strokeStyle = "#ff85b3";
        context.stroke();
        context.fillStyle = "#ff85b3";
        context.font = "16px Segoe UI, sans-serif";
        context.textAlign = "center";
        context.fillText("R", 700, 396);
        const electronCount = Math.max(1, Math.ceil(5 * progress));
        for (let index = 0; index < electronCount; index += 1) {
          const distance = (time * 90 + index * 115) % 1050;
          let x;
          let y;
          if (distance < 445) { x = 255 + distance; y = 350; }
          else if (distance < 525) { x = 700; y = 350 + distance - 445; }
          else if (distance < 970) { x = 700 - (distance - 525); y = 430; }
          else { x = 255; y = 430 - (distance - 970); }
          context.beginPath();
          context.arc(x, y, 5, 0, Math.PI * 2);
          context.fillStyle = "#f6c445";
          context.fill();
        }
      } else if (/graph|plot|chart|đồ thị|biểu đồ|tọa độ|function/.test(kind)) {
        context.beginPath();
        context.moveTo(105, 430);
        context.lineTo(105, 330);
        context.moveTo(105, 430);
        context.lineTo(820, 430);
        context.stroke();
        context.beginPath();
        for (let step = 0; step <= Math.floor(100 * progress); step += 1) {
          const x = 120 + step * 6.7;
          const y = 380 - Math.sin(step / 11) * 55;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = "#ff85b3";
        context.stroke();
      } else if (/timeline|time|dòng thời gian/.test(kind)) {
        context.beginPath();
        context.moveTo(120, baseY);
        context.lineTo(820, baseY);
        context.stroke();
        for (let index = 0; index < Math.ceil(5 * progress); index += 1) {
          context.beginPath();
          context.arc(150 + index * 150, baseY, 8, 0, Math.PI * 2);
          context.fillStyle = ["#4da6ff", "#f6c445", "#ff85b3"][index % 3];
          context.fill();
        }
      } else if (/flow|process|quy trình/.test(kind)) {
        for (let index = 0; index < Math.ceil(4 * progress); index += 1) {
          const x = 125 + index * 175;
          context.fillStyle = ["#4da6ff", "#f6c445", "#ff85b3", "#4da6ff"][index];
          context.globalAlpha = sceneAlpha * Math.min(1, progress * 2);
          context.beginPath();
          context.rect(x, 370, 125, 62);
          context.fill();
          context.fillStyle = "#111";
          context.font = "600 17px Segoe UI, sans-serif";
          context.textAlign = "center";
          context.fillText(String(index + 1), x + 62, 407);
        }
      } else if (/diagram|concept|mind|sơ đồ|khái niệm/.test(kind)) {
        const nodes = [
          { x: 470, y: 365, label: "Ý chính" },
          { x: 265, y: 405, label: "A" },
          { x: 675, y: 405, label: "B" },
          { x: 365, y: 300, label: "C" },
          { x: 575, y: 300, label: "D" }
        ];
        nodes.slice(1).forEach((node, index) => {
          if ((index + 1) / (nodes.length - 1) <= progress) {
            context.beginPath();
            context.moveTo(nodes[0].x, nodes[0].y);
            context.lineTo(node.x, node.y);
            context.strokeStyle = "#55585c";
            context.stroke();
          }
        });
        nodes.forEach((node, index) => {
          if (index && index / (nodes.length - 1) > progress) return;
          context.beginPath();
          context.arc(node.x, node.y, index ? 24 : 34, 0, Math.PI * 2);
          context.fillStyle = ["#f6c445", "#4da6ff", "#ff85b3", "#4da6ff", "#ff85b3"][index];
          context.fill();
          context.fillStyle = "#141414";
          context.font = "600 12px Segoe UI, sans-serif";
          context.textAlign = "center";
          context.fillText(node.label, node.x, node.y + 4);
        });
      } else {
        const count = Math.ceil(5 * progress);
        for (let index = 0; index < count; index += 1) {
          const x = 180 + index * 145;
          const y = baseY - (index % 2) * 28;
          context.beginPath();
          context.arc(x, y, 22, 0, Math.PI * 2);
          context.fillStyle = ["#4da6ff", "#f6c445", "#ff85b3"][index % 3];
          context.fill();
          if (index > 0) {
            context.beginPath();
            context.moveTo(x - 120, baseY - ((index - 1) % 2) * 28);
            context.lineTo(x - 24, y);
            context.strokeStyle = "#777";
            context.stroke();
          }
        }
      }
      context.shadowBlur = 0;
      context.restore();
    }
    function drawAvatar(time) {
      const x = WIDTH - 75;
      const y = HEIGHT - 82 + Math.sin(time * 5) * 4;
      context.save();
      context.beginPath();
      context.arc(x, y, 39, 0, Math.PI * 2);
      context.fillStyle = "#252628";
      context.fill();
      context.clip();
      if (!avatarFailed && avatar.complete && avatar.naturalWidth) {
        const scale = Math.max(78 / avatar.naturalWidth, 78 / avatar.naturalHeight);
        const width = avatar.naturalWidth * scale;
        const height = avatar.naturalHeight * scale;
        context.drawImage(avatar, x - width / 2, y - height / 2, width, height);
      } else {
        context.fillStyle = character.color;
        context.font = "600 30px Segoe UI, sans-serif";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(character.monogram, x, y);
      }
      context.restore();
      context.beginPath();
      context.arc(x, y, 39, 0, Math.PI * 2);
      context.strokeStyle = character.color;
      context.lineWidth = 3;
      context.stroke();
    }
    function drawScene(scene, index, progress, alpha, slide) {
      const color = character.color;
      context.save();
      context.globalAlpha = alpha;
      context.translate(slide, 0);
      context.textAlign = "left";
      context.textBaseline = "alphabetic";
      context.fillStyle = color;
      context.font = "600 22px Segoe UI, sans-serif";
      context.fillText(lesson.title.slice(0, 58), 64, 72, 820);
      context.fillStyle = "#f0f0f1";
      context.font = "500 18px Segoe UI, sans-serif";
      context.fillText(scene.title.slice(0, 70), 64, 111, 820);
      const sourceLines = (scene.boardLines.length ? scene.boardLines : [scene.formula || scene.subtitle])
        .map(formatLectureBoardText).filter(Boolean).slice(0, 5);
      const boardLines = [];
      context.font = "500 27px Segoe UI, sans-serif";
      sourceLines.forEach((sourceLine) => {
        let line = "";
        sourceLine.split(/\s+/).forEach((word) => {
          const candidate = line ? `${line} ${word}` : word;
          if (line && context.measureText(candidate).width > 790) {
            boardLines.push(line);
            line = word;
          } else line = candidate;
        });
        if (line) boardLines.push(line);
      });
      boardLines.length = Math.min(boardLines.length, 5);
      context.textAlign = "left";
      boardLines.forEach((line, lineIndex) => {
        const lineProgress = Math.max(0, Math.min(1, progress * boardLines.length * 1.4 - lineIndex));
        if (!lineProgress) return;
        const fontSize = Math.max(20, Math.min(27, 27 * 790 / Math.max(790, context.measureText(line).width)));
        context.globalAlpha = alpha * easeOutCubic(lineProgress);
        context.font = `500 ${fontSize}px Segoe UI, sans-serif`;
        context.fillStyle = lineIndex === 0 ? "#f2f2f3" : (line.includes("=") || line.includes("→") ? color : "#d7d8da");
        context.fillText(line, 72, 178 + lineIndex * 46);
      });
      context.restore();
    }
    function drawFrame() {
      const current = sceneAt(elapsed);
      const scene = current.scene;
      if (playing && current.index !== voiceSceneIndex) startLectureNarration(scene, current.index);
      updateLectureNarration(scene, current.index, current.progress);
      context.fillStyle = "#000";
      context.fillRect(0, 0, WIDTH, HEIGHT);
      const transitionDuration = Math.min(0.7, scene.duration * 0.22);
      const localTime = elapsed - current.start;
      if (current.index > 0 && localTime < transitionDuration) {
        const previous = scenes[current.index - 1];
        const transition = easeOutCubic(localTime / transitionDuration);
        drawScene(previous, current.index - 1, 1, 1 - transition, -28 * transition);
        drawScene(scene, current.index, easeOutCubic(current.progress * 1.3), transition, 28 * (1 - transition));
      } else {
        drawScene(scene, current.index, easeOutCubic(current.progress), 1, 0);
      }
      drawAvatar(elapsed);
      seek.value = String(Math.round(elapsed / total * 1000));
      timeLabel.textContent = `${formatTime(elapsed)} / ${formatTime(total)}`;
    }
    function finishPlayback() {
      playing = false;
      pauseLectureVoice();
      if (activeLectureVoiceController === lectureVoiceController) activeLectureVoiceController = null;
      elapsed = total;
      setButtonIcon(playButton, "play");
      playButton.setAttribute("aria-label", language === "vi" ? "Phát lại" : "Replay");
      drawFrame();
      if (recording && recording.state !== "inactive") recording.stop();
    }
    function tick(time) {
      if (!playing) return;
      if (lastFrameTime) {
        const delta = Math.max(0, (time - lastFrameTime) / 1000);
        elapsed += delta;
        frameIntervals.push(delta);
        if (frameIntervals.length > 30) frameIntervals.shift();
        const average = frameIntervals.reduce((sum, interval) => sum + interval, 0) / frameIntervals.length;
        if (average > 0) measuredFrameRate = Math.min(240, Math.max(30, Math.round(1 / average)));
      }
      lastFrameTime = time;
      if (elapsed >= total) { finishPlayback(); return; }
      drawFrame();
      frameId = requestAnimationFrame(tick);
    }
    function play() {
      if (elapsed >= total) elapsed = 0;
      playing = true;
      activeLectureVoiceController = lectureVoiceController;
      syncLectureVoice();
      lastFrameTime = 0;
      setButtonIcon(playButton, "pause");
      playButton.setAttribute("aria-label", language === "vi" ? "Tạm dừng" : "Pause");
      frameId = requestAnimationFrame(tick);
    }
    function pause() {
      playing = false;
      pauseLectureVoice();
      if (activeLectureVoiceController === lectureVoiceController) activeLectureVoiceController = null;
      if (frameId) cancelAnimationFrame(frameId);
      setButtonIcon(playButton, "play");
      playButton.setAttribute("aria-label", language === "vi" ? "Phát" : "Play");
      drawFrame();
    }
    playButton.setAttribute("aria-label", language === "vi" ? "Phát" : "Play");
    playButton.addEventListener("click", () => { if (playing) pause(); else play(); });
    function updateMuteControl() {
      setButtonIcon(muteButton, voiceMuted ? "volumeMuted" : "volume");
      muteButton.setAttribute("aria-pressed", String(voiceMuted));
      const label = voiceMuted
        ? (language === "vi" ? "Bật tiếng" : "Unmute")
        : (language === "vi" ? "Tắt tiếng" : "Mute");
      muteButton.setAttribute("aria-label", label);
      muteButton.title = label;
    }
    muteButton.addEventListener("click", () => {
      voiceMuted = !voiceMuted;
      if (voiceAudio) voiceAudio.muted = voiceMuted;
      updateMuteControl();
    });
    volumeSlider.addEventListener("input", () => {
      voiceVolume = Number(volumeSlider.value);
      if (voiceAudio) voiceAudio.volume = voiceVolume;
    });
    updateMuteControl();
    seek.addEventListener("input", () => {
      elapsed = total * Number(seek.value) / 1000;
      drawFrame();
    });
    ccButton.addEventListener("click", () => {
      captionsEnabled = !captionsEnabled;
      ccButton.setAttribute("aria-pressed", String(captionsEnabled));
      drawFrame();
    });
    fullscreenButton.setAttribute("aria-label", language === "vi" ? "Toàn màn hình" : "Fullscreen");
    fullscreenButton.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await player.requestFullscreen();
      } catch (error) {
        status.textContent = error.message || (language === "vi" ? "Không thể bật toàn màn hình." : "Could not enter fullscreen.");
      }
    });
    downloadButton.addEventListener("click", () => {
      if (!window.MediaRecorder || typeof canvas.captureStream !== "function") {
        status.textContent = language === "vi" ? "Trình duyệt không hỗ trợ ghi video WebM." : "This browser cannot record WebM video.";
        return;
      }
      try {
        const mimeType = typeof MediaRecorder.isTypeSupported === "function"
          ? ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]
            .find((type) => MediaRecorder.isTypeSupported(type))
          : "";
        recordingStream = canvas.captureStream(measuredFrameRate);
        recording = mimeType ? new MediaRecorder(recordingStream, { mimeType }) : new MediaRecorder(recordingStream);
        const chunks = [];
        discardRecording = false;
        recording.addEventListener("dataavailable", (event) => { if (event.data.size) chunks.push(event.data); });
        recording.addEventListener("stop", () => {
          downloadButton.disabled = false;
          if (recordingStream) recordingStream.getTracks().forEach((track) => track.stop());
          recordingStream = null;
          if (discardRecording || !chunks.length) return;
          const blob = new Blob(chunks, { type: recording.mimeType || "video/webm" });
          downloadUrl = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = downloadUrl;
          link.download = `${lesson.title.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") || "lecture"}.webm`;
          document.body.append(link);
          link.click();
          link.remove();
          status.textContent = language === "vi" ? "Video đã được tải xuống." : "Video downloaded.";
          setTimeout(() => {
            if (downloadUrl) URL.revokeObjectURL(downloadUrl);
            downloadUrl = "";
          }, 30000);
        });
        recording.start(250);
        downloadButton.disabled = true;
        status.textContent = language === "vi" ? "Đang ghi video; quá trình tải bắt đầu..." : "Recording video; download will start when it finishes...";
        elapsed = 0;
        drawFrame();
        play();
      } catch (error) {
        console.error("Không thể ghi video WebM:", error);
        if (recordingStream) recordingStream.getTracks().forEach((track) => track.stop());
        recordingStream = null;
        status.textContent = error.message || (language === "vi" ? "Không thể ghi video." : "Could not record video.");
      }
    });
    player._cleanup = () => {
      pause();
      if (voiceAudio && activeVoiceAudio === voiceAudio) stopCurrentVoice();
      if (recording && recording.state !== "inactive") {
        discardRecording = true;
        recording.stop();
      }
      if (recordingStream) recordingStream.getTracks().forEach((track) => track.stop());
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    };
    player._play = play;
    player._pause = pause;
    player.dataset.state = "ready";
    player.querySelector(".lecture-frame").setAttribute("aria-label", lesson.title);
    downloadButton.replaceChildren(iconSvg("download"));
    const downloadLabel = document.createElement("span");
    downloadLabel.textContent = language === "vi" ? "Tải video xuống" : "Download video";
    downloadButton.append(downloadLabel);
    status.textContent = language === "vi" ? "Video bài giảng đã sẵn sàng." : "Lecture video is ready.";
    drawFrame();
    play();
  }
  async function regenerateAnswer(index) {
    const chat = getChat();
    if (!chat || isSending || !chat.messages[index] || chat.messages[index].role !== "assistant") return;
    chat.messages.splice(index);
    persist(STORE.chats, chats);
    renderMessages(chat);
    isSending = true;
    const controller = new AbortController();
    abortController = controller;
    const timeout = createRequestTimeout(controller);
    $("#chatArea").append(typingIndicator(getCharacter(chat.characterId)));
    setSendingState(true);
    const renderStream = createStreamingRenderer(chat);
    try {
      const answer = await requestAssistantResponse(chat, controller.signal, renderStream);
      chat.messages.push({ role: "assistant", text: answer });
      chat.updatedAt = Date.now();
      persist(STORE.chats, chats);
      await renderStream.finish(answer, chat.messages.length - 1, previousUserPrompt(chat.messages, chat.messages.length - 1));
      renderHistory();
    } catch (error) {
      if (error.name === "AbortError" && !timeout.expired()) {
        renderMessages(chat);
        return;
      }
      console.error(`${settings.aiProvider === "gemini" ? "Gemini" : "Ollama"} regenerate failed:`, error);
      showNotice(assistantRequestErrorMessage(error, timeout.expired()), true);
      renderMessages(chat);
    } finally {
      isSending = false;
      clearTypingIndicator();
      timeout.clear();
      if (abortController === controller) abortController = null;
      setSendingState(false);
    }
  }
  function openSettings() {
    el.model.value = settings.model;
    el.aiProvider.value = settings.aiProvider;
    el.themeMode.value = appearance.mode;
    el.themeAccentAuto.checked = !appearance.accentColor;
    el.themeAccentColor.value = appearance.accentColor || getCharacter().color;
    el.themeAccentColor.disabled = el.themeAccentAuto.checked;
    renderChatBackgroundControls();
    updateProviderSettingsVisibility();
    el.settingsStatus.textContent = "";
    el.backupStatus.textContent = "";
    lockAdminPanel();
    el.adminAccessStatus.textContent = "";
    applyLanguage(activeDictionary);
    showAnimatedPanel(el.settings);
    $("#closeSettingsButton").focus();
  }
  function updateProviderSettingsVisibility() {
    const useGemini = el.aiProvider.value === "gemini";
    el.geminiSettings.hidden = !useGemini;
    el.ollamaSettings.hidden = useGemini;
    webSearchButtons.forEach((button) => { button.disabled = !useGemini; });
  }
  function setAdminState() {
    el.adminPanel.hidden = !adminUnlocked;
    el.adminUnlockForm.hidden = adminUnlocked;
  }
  function lockAdminPanel() {
    adminUnlocked = false;
    el.adminPasswordInput.value = "";
    el.adminApiKeyStatus.textContent = "";
    setAdminState();
  }
  async function unlockAdminPanel(event) {
    event.preventDefault();
    const password = el.adminPasswordInput.value;
    el.adminPasswordInput.value = "";
    if (!password) return;

    const button = $("#unlockAdminButton");
    button.disabled = true;
    el.adminAccessStatus.textContent = activeLocale === "vi" ? "Đang xác minh..." : "Verifying...";
    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error(activeLocale === "vi" ? "Máy chủ trả về phản hồi không hợp lệ." : "The server returned an invalid response.");
      }
      if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
      if (typeof result.apiKeyConfigured !== "boolean") {
        throw new Error(activeLocale === "vi" ? "Máy chủ không trả trạng thái API key hợp lệ." : "The server returned an invalid API key status.");
      }

      adminUnlocked = true;
      setAdminState();
      renderAdminPromptEditor();
      el.adminApiKeyStatus.textContent = result.apiKeyConfigured
        ? (activeLocale === "vi" ? "Đã cấu hình; chatbot dùng khóa máy chủ cho mọi người." : "Configured; chat uses the server-side key for everyone.")
        : (activeLocale === "vi" ? "Chưa cấu hình; hãy đặt GEMINI_API_KEY trong secrets của máy chủ." : "Not configured; set GEMINI_API_KEY in the server secrets.");
      el.adminAccessStatus.textContent = activeLocale === "vi" ? "Đã mở bảng quản trị." : "Admin panel unlocked.";
    } catch (error) {
      el.adminAccessStatus.textContent = error.message || (activeLocale === "vi" ? "Không thể xác minh mật khẩu." : "Could not verify the password.");
    } finally {
      button.disabled = false;
    }
  }
  function renderAdminPromptEditor() {
    const character = characters.find((item) => item.id === el.adminPromptCharacter.value) || characters[0];
    el.adminPromptEditor.value = typeof customPrompts[character.id] === "string"
      ? customPrompts[character.id] : character.prompt;
    el.adminPromptStatus.textContent = "";
  }
  function saveAdminPrompt() {
    if (!adminUnlocked) return;
    const character = characters.find((item) => item.id === el.adminPromptCharacter.value);
    const prompt = el.adminPromptEditor.value.trim();
    if (!character || !prompt) {
      el.adminPromptStatus.textContent = activeLocale === "vi" ? "Prompt không được để trống." : "Prompt cannot be empty.";
      return;
    }
    const previous = customPrompts[character.id];
    customPrompts[character.id] = prompt;
    if (!persist(STORE.prompts, customPrompts)) {
      if (typeof previous === "string") customPrompts[character.id] = previous;
      else delete customPrompts[character.id];
      el.adminPromptStatus.textContent = activeLocale === "vi" ? "Không thể lưu prompt." : "Could not save prompt.";
      return;
    }
    el.adminPromptStatus.textContent = activeLocale === "vi" ? "Đã lưu System Prompt." : "System prompt saved.";
  }
  function renderAvatarUploads() {
    el.avatarUploadList.replaceChildren();
    characters.forEach((character) => {
      const label = document.createElement("label");
      label.className = "upload-row";
      label.append(document.createTextNode(character.name));
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.addEventListener("change", () => {
        saveAvatarFile(input.files[0], character.id);
        input.value = "";
      });
      label.append(input);
      el.avatarUploadList.append(label);
    });
  }
  function resizeAvatar(image, type) {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const context = canvas.getContext("2d");
      if (!context) { reject(new Error("Không thể xử lý ảnh avatar.")); return; }
      const side = Math.min(image.naturalWidth, image.naturalHeight);
      context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2,
        side, side, 0, 0, 256, 256);
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Không thể mã hóa ảnh avatar."));
      }, type === "image/png" ? "image/png" : "image/jpeg", 0.9);
    });
  }
  async function saveAvatarFile(file, id) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { showNotice("Chỉ hỗ trợ ảnh.", true); return; }
    const image = new Image();
    const tempUrl = URL.createObjectURL(file);
    image.onload = async () => {
      try {
        const storedImage = await resizeAvatar(image, file.type);
        await writeAvatarToDatabase(id, storedImage);
        const oldUrl = avatarObjectUrls.get(id);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        avatarObjectUrls.delete(id);
        avatarImages.set(id, storedImage);
        updateCharacterChrome();
        renderHistory();
        if (getChat()) renderMessages(getChat());
        if (id === "user-profile") showNotice("Avatar cá nhân đã được lưu trên thiết bị.");
        else el.backupStatus.textContent = "Avatar đã được lưu trên thiết bị.";
      } catch (error) {
        console.error("Không thể lưu avatar:", error);
        el.backupStatus.textContent = "Không thể lưu avatar vào IndexedDB.";
        if (id === "sidebar" || id === "user-profile") showNotice("Không thể lưu avatar cá nhân vào IndexedDB.", true);
      } finally {
        URL.revokeObjectURL(tempUrl);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(tempUrl);
      showNotice("Không thể mở ảnh đã chọn.", true);
    };
    image.src = tempUrl;
  }
  async function exportAvatarBackup() {
    const avatars = {};
    for (const character of characters) {
      const id = character.id;
      const image = avatarImages.get(id) || await loadAvatarAsset(DEFAULT_AVATARS[id]);
      avatars[id] = { data: typeof image === "string" ? image : await blobToDataUrl(image) };
    }
    if (avatarImages.has("sidebar")) {
      const sidebarImage = avatarImages.get("sidebar");
      avatars.sidebar = { data: typeof sidebarImage === "string" ? sidebarImage : await blobToDataUrl(sidebarImage) };
    }
    if (avatarImages.has("user-profile")) {
      const profileImage = avatarImages.get("user-profile");
      avatars["user-profile"] = { data: typeof profileImage === "string" ? profileImage : await blobToDataUrl(profileImage) };
    }
    const backup = { format: "KessokuAvatarBackup", version: 1, exportedAt: new Date().toISOString(), avatars };
    const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "kessoku-avatar-backup.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    el.backupStatus.textContent = "Đã xuất file backup Avatar.";
  }
  async function importAvatarBackup(file) {
    if (!file) return;
    const text = await file.text();
    const backup = JSON.parse(text);
    if (!backup || backup.format !== "KessokuAvatarBackup" || backup.version !== 1 ||
        !backup.avatars || typeof backup.avatars !== "object" || Array.isArray(backup.avatars)) {
      throw new Error("File backup Avatar không đúng định dạng.");
    }
    const allowedIds = new Set([...characters.map((character) => character.id), "sidebar", "user-profile"]);
    const entries = Object.entries(backup.avatars);
    if (!entries.length) throw new Error("File backup không chứa avatar nào.");
    for (const [id, value] of entries) {
      if (!allowedIds.has(id) || !value || typeof value.data !== "string") {
        throw new Error("File backup chứa dữ liệu avatar không hợp lệ.");
      }
      const image = dataUrlToBlob(value.data);
      await writeAvatarToDatabase(id, image);
      const oldUrl = avatarObjectUrls.get(id);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      avatarObjectUrls.delete(id);
      avatarImages.set(id, image);
    }
    updateCharacterChrome();
    renderHistory();
    if (getChat()) renderMessages(getChat());
    el.backupStatus.textContent = "Đã khôi phục avatar từ file backup.";
  }
  function saveSettings() {
    const nextAppearance = {
      mode: el.themeMode.value === "light" ? "light" : "dark",
      accentColor: el.themeAccentAuto.checked ? "" : el.themeAccentColor.value
    };
    if (!persist(STORE.appearance, nextAppearance)) return;
    appearance = nextAppearance;
    applyAppearance();
    if (adminUnlocked) {
      const model = el.model.value.trim();
      const aiProvider = el.aiProvider.value === "gemini" ? "gemini" : "ollama";
      if (aiProvider === "ollama" && !model) {
        el.settingsStatus.textContent = "Tên model không được để trống.";
        return;
      }
      const previousSettings = settings;
      settings = {
        ...settings,
        ...(aiProvider === "ollama" ? { model } : {}),
        aiProvider
      };
      if (!persistSettings()) { settings = previousSettings; return; }
    }
    el.settingsStatus.textContent = activeLocale === "vi" ? "Đã lưu." : "Saved.";
  }
  function openMemory() {
    try { el.memoryInput.value = localStorage.getItem(STORE.memory) || ""; }
    catch (error) {
      console.error("Không thể đọc bộ nhớ dài hạn:", error);
      showNotice("Không thể đọc bộ nhớ dài hạn.");
    }
    el.memoryStatus.textContent = "";
    showAnimatedPanel(el.memory);
    el.memoryInput.focus();
  }
  function saveMemory() {
    try {
      localStorage.setItem(STORE.memory, el.memoryInput.value.trim());
      el.memoryStatus.textContent = activeLocale === "vi" ? "Đã lưu bộ nhớ." : "Memory saved.";
    } catch (error) {
      console.error("Không thể lưu bộ nhớ dài hạn:", error);
      el.memoryStatus.textContent = activeLocale === "vi" ? "Không thể lưu bộ nhớ." : "Could not save memory.";
    }
  }
  function showAnimatedPanel(panel) {
    const pendingClose = panelCloseTimers.get(panel);
    if (pendingClose) window.clearTimeout(pendingClose);
    panelCloseTimers.delete(panel);
    panel.classList.remove("is-closing");
    panel.hidden = false;
  }
  function hideAnimatedPanel(panel) {
    if (panel.hidden) return;
    const pendingClose = panelCloseTimers.get(panel);
    if (pendingClose) window.clearTimeout(pendingClose);
    panel.classList.add("is-closing");
    panelCloseTimers.set(panel, window.setTimeout(() => {
      panel.hidden = true;
      panel.classList.remove("is-closing");
      panelCloseTimers.delete(panel);
    }, 180));
  }
  function hideSidebar() { el.sidebar.classList.remove("open"); }
  function bindForm(form, input) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const send = input === el.input ? el.sendButton : el.sendButtonClone;
      send.classList.remove("send-launch");
      void send.offsetWidth;
      send.classList.add("send-launch");
      window.setTimeout(() => send.classList.remove("send-launch"), 380);
      submitMessage(input.value);
    });
    input.addEventListener("input", () => {
      const other = input === el.input ? el.inputClone : el.input;
      if (other.value !== input.value) other.value = input.value;
      updateSendButtonState();
      input.style.height = "auto";
      input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); }
    });
  }

  document.addEventListener("pointerdown", addButtonRipple, true);
  $("#newChatButton").addEventListener("click", newChat);
  $("#searchButton").addEventListener("click", () => { el.searchWrap.hidden = !el.searchWrap.hidden; if (!el.searchWrap.hidden) el.search.focus(); else { el.search.value = ""; renderHistory(); } });
  el.search.addEventListener("input", renderHistory);
  $("#memoryButton").addEventListener("click", openMemory);
  $("#collapseSidebar").addEventListener("click", () => el.sidebar.classList.toggle("collapsed"));
  $("#openSidebar").addEventListener("click", () => el.sidebar.classList.add("open"));
  $("#closeSidebar").addEventListener("click", hideSidebar);
  el.trigger.addEventListener("click", () => {
    if (el.dropdown.hidden) {
      showAnimatedPanel(el.dropdown);
      el.trigger.setAttribute("aria-expanded", "true");
    } else {
      hideAnimatedPanel(el.dropdown);
      el.trigger.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".character-menu-wrap")) { hideAnimatedPanel(el.dropdown); el.trigger.setAttribute("aria-expanded", "false"); }
  });
  $("#attachButton").addEventListener("click", () => el.imageInput.click());
  $("#attachButtonClone").addEventListener("click", () => el.imageInput.click());
  el.imageInput.addEventListener("change", () => setAttachment(el.imageInput.files[0]));
  webSearchButtons.forEach((button) => button.addEventListener("click", () => {
    webSearchEnabled = !webSearchEnabled;
    webSearchButtons.forEach((toggle) => toggle.setAttribute("aria-pressed", String(webSearchEnabled)));
  }));
  [el.stopButton, el.stopButtonClone].forEach((button) => button.addEventListener("click", () => {
    if (abortController) abortController.abort();
  }));
  $("#openCanvasButton").addEventListener("click", () => openCanvas());
  $("#closeCanvasButton").addEventListener("click", () => hideAnimatedPanel(el.canvas));
  $("#runCanvasButton").addEventListener("click", runCanvasPreview);
  $("#closeMemoryButton").addEventListener("click", () => hideAnimatedPanel(el.memory));
  $("#saveMemoryButton").addEventListener("click", saveMemory);
  bindForm(el.form, el.input);
  bindForm(el.formClone, el.inputClone);
  $("#openSettingsButton").addEventListener("click", () => openSettings());
  $("#guestLoginButton").addEventListener("click", enterGuestMode);
  document.querySelectorAll(".intro-character").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.character;
      selectCharacter(id);
      document.querySelectorAll(".intro-character").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      const character = getCharacter(id);
      setTextContent($("#introSelectedCharacter"), character.name);
      el.loginBanner.src = DEFAULT_AVATARS[id];
      el.loginBanner.alt = character.name;
      el.loginBanner.dataset.characterId = id;
    });
  });
  el.accountTrigger.addEventListener("click", () => {
    if (el.accountMenu.hidden) {
      showAnimatedPanel(el.accountMenu);
      el.accountTrigger.setAttribute("aria-expanded", "true");
    } else {
      hideAnimatedPanel(el.accountMenu);
      el.accountTrigger.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".account-menu-wrap")) {
      hideAnimatedPanel(el.accountMenu);
      el.accountTrigger.setAttribute("aria-expanded", "false");
    }
  });
  $("#changeProfileAvatarButton").addEventListener("click", () => {
    hideAnimatedPanel(el.accountMenu);
    el.accountTrigger.setAttribute("aria-expanded", "false");
    el.sidebarAvatarInput.click();
  });
  el.sidebarAvatarInput.addEventListener("change", () => {
    saveAvatarFile(el.sidebarAvatarInput.files[0], "user-profile");
    el.sidebarAvatarInput.value = "";
  });
  $("#renameAccountButton").addEventListener("click", () => {
    hideAnimatedPanel(el.accountMenu);
    el.accountTrigger.setAttribute("aria-expanded", "false");
    el.profileNameInput.value = userAccount ? userAccount.displayName : "";
    showAnimatedPanel(el.profileNameModal);
    el.profileNameInput.focus();
  });
  $("#profileNameForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const displayName = el.profileNameInput.value.trim();
    if (!displayName) return;
    try {
      await persistUserAccount({ ...(userAccount || {}), displayName, isLoggedIn: false });
      renderAccountControls();
      hideAnimatedPanel(el.profileNameModal);
    } catch (error) {
      showNotice(error.message || "Không thể lưu tên hiển thị.", true);
    }
  });
  $("#closeProfileNameButton").addEventListener("click", () => hideAnimatedPanel(el.profileNameModal));
  $("#cancelProfileNameButton").addEventListener("click", () => hideAnimatedPanel(el.profileNameModal));
  el.adminUnlockForm.addEventListener("submit", unlockAdminPanel);
  $("#closeSettingsButton").addEventListener("click", () => {
    lockAdminPanel();
    hideAnimatedPanel(el.settings);
  });
  $("#returnToIntroButton").addEventListener("click", () => {
    hideAnimatedPanel(el.settings);
    newChat();
    guestSession = false;
    setAuthenticatedView(false);
  });
  $("#saveSettingsButton").addEventListener("click", saveSettings);
  el.themeAccentAuto.addEventListener("change", () => {
    el.themeAccentColor.disabled = el.themeAccentAuto.checked;
  });
  el.themeAccentColor.addEventListener("input", () => {
    el.themeAccentAuto.checked = false;
    el.themeAccentColor.disabled = false;
  });
  $("#chooseChatBackgroundButton").addEventListener("click", () => el.chatBackgroundInput.click());
  el.chatBackgroundInput.addEventListener("change", async () => {
    try { await saveChatBackground(el.chatBackgroundInput.files[0]); }
    finally { el.chatBackgroundInput.value = ""; }
  });
  el.removeChatBackgroundButton.addEventListener("click", removeChatBackground);
  el.chatBackgroundVideo.addEventListener("error", () => {
    if (document.documentElement.dataset.chatBackground !== "video") return;
    el.chatBackgroundStatus.textContent = "Trình duyệt không phát được video MP4 này.";
    showNotice(el.chatBackgroundStatus.textContent, true);
  });
  el.aiProvider.addEventListener("change", updateProviderSettingsVisibility);
  $("#exportAvatarsButton").addEventListener("click", async () => {
    try { await exportAvatarBackup(); }
    catch (error) {
      console.error("Không thể xuất backup avatar:", error);
      el.backupStatus.textContent = "Không thể xuất file backup Avatar.";
    }
  });
  $("#importAvatarsButton").addEventListener("click", () => el.backupInput.click());
  el.backupInput.addEventListener("change", async () => {
    try { await importAvatarBackup(el.backupInput.files[0]); }
    catch (error) {
      console.error("Không thể khôi phục backup avatar:", error);
      el.backupStatus.textContent = error.message || "Không thể khôi phục avatar từ file.";
    } finally {
      el.backupInput.value = "";
    }
  });
  $("#notesButton").addEventListener("click", () => {
    el.notesInput.value = localStorage.getItem(STORE.notes) || "";
    $("#notesStatus").textContent = "";
    showAnimatedPanel(el.notes);
  });
  $("#closeNotesButton").addEventListener("click", () => hideAnimatedPanel(el.notes));
  $("#closeStudyModalButton").addEventListener("click", () => hideAnimatedPanel(el.studyModal));
  $("#closeStudyModalFooter").addEventListener("click", () => hideAnimatedPanel(el.studyModal));
  $("#saveNotesButton").addEventListener("click", () => {
    try { localStorage.setItem(STORE.notes, el.notesInput.value); $("#notesStatus").textContent = textFor("notesSaved"); }
    catch (error) { console.error("Không thể lưu ghi chú:", error); $("#notesStatus").textContent = "Không thể lưu ghi chú."; }
  });
  [el.settings, el.notes, el.memory, el.studyModal].forEach((modal) => modal.addEventListener("click", (event) => {
    if (event.target === modal) hideAnimatedPanel(modal);
  }));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      [el.settings, el.notes, el.memory, el.studyModal, el.dropdown].forEach(hideAnimatedPanel);
      el.trigger.setAttribute("aria-expanded", "false");
      [el.canvas].forEach(hideAnimatedPanel);
      hideSidebar();
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); newChat(); }
  });

  async function initializeApp() {
    el.aiProvider.value = settings.aiProvider;
    updateProviderSettingsVisibility();
    try {
      await initializeAvatarStorage();
    } catch (error) {
      console.error("Không thể khởi tạo IndexedDB avatar:", error);
      showNotice("Không thể truy cập IndexedDB để tải avatar. Ảnh cũ chỉ khả dụng trong phiên này.");
      Object.entries(legacyAvatars).forEach(([id, image]) => {
        if (typeof image === "string" && (id === "sidebar" || characters.some((character) => character.id === id))) {
          avatarImages.set(id, image);
        }
      });
    }
    if (shouldPersistSettings) persistSettings();
    await initializeLanguage();
    applyAppearance();
    renderChatBackgroundControls();
    updateCharacterChrome();
    initializeLoginBanner();
    renderAvatarUploads();
    renderHistory();
    setAuthenticatedView(false);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
  else initializeApp();
})();
