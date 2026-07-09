
const url = "https://shulmanquotes.vercel.app/api/quote/random";

async function fetchQuote() {
  try {
    const req = new Request(url);
    const quoteData = await req.loadJSON();
    let widget = await createWidget(quoteData);
  
    widget.url = "https://shulmanquotes.vercel.app/";
    
    return widget;
    
  } catch (error) {
    let widget = new ListWidget();
    widget.addText("❌ Ошибка загрузки");
    widget.backgroundColor = Color.red();
    return widget;
  }
}

async function createWidget(quoteData) {
  let widget = new ListWidget();
  widget.backgroundColor = new Color("#1C1C1E");
  
  let mainStack = widget.addStack();
  mainStack.layoutVertically();
  mainStack.spacing = 8;
  
  let headerStack = mainStack.addStack();
  headerStack.layoutHorizontally();
  let title = headerStack.addText("📜 Цитата дня");
  title.font = Font.boldSystemFont(11);
  title.textColor = Color.yellow();
  headerStack.addSpacer();
  
  let refreshIcon = headerStack.addText("🔄");
  refreshIcon.font = Font.systemFont(11);
  refreshIcon.textColor = Color.gray();
  refreshIcon.url = "scriptable:///run?scriptName=Цитаты%20Шульман";
  
  mainStack.addSpacer(6);
  
  let quoteText = mainStack.addText(quoteData.text);
  quoteText.font = Font.regularSystemFont(12);
  quoteText.textColor = Color.white();
  quoteText.minimumScaleFactor = 0.5;
  quoteText.lineLimit = 0;
  
  mainStack.addSpacer(6);
  
  let authorStack = mainStack.addStack();
  authorStack.layoutHorizontally();
  let authorText = authorStack.addText("👤 Екатерина Михайловна Шульман");
  authorText.font = Font.italicSystemFont(9);
  authorText.textColor = Color.gray();
  authorText.minimumScaleFactor = 0.7;
  
  authorStack.addSpacer();
  
  if (quoteData.source && quoteData.source.length > 0) {
    let bookStack = mainStack.addStack();
    bookStack.layoutHorizontally();
    let bookText = bookStack.addText(`📚 ${quoteData.source}`);
    bookText.font = Font.italicSystemFont(9);
    bookText.textColor = Color.gray();
    bookText.minimumScaleFactor = 0.7;
    bookText.lineLimit = 1;
  }
  
  mainStack.addSpacer(4);
  
  let linkStack = mainStack.addStack();
  linkStack.layoutHorizontally();
  linkStack.addSpacer();
  let moreLink = linkStack.addText("Подробнее →");
  moreLink.font = Font.systemFont(9);
  moreLink.textColor = Color.blue();
  moreLink.url = "https://shulmanquotes.vercel.app/";
  
  widget.setPadding(12, 12, 12, 12);
  return widget;
}

if (config.runsInWidget) {
  let widget = await fetchQuote();
  Script.setWidget(widget);
  Script.complete();
} else {
  let widget = await fetchQuote();
  await widget.presentMedium();
}
