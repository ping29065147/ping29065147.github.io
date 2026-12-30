(function(){const api=(function routes(locales) {
  const lookup = new Map(locales.map(l=>[l.key,l]))
  const zhGuide='/game/a-equals-b/',enGuide='/game/a-equals-b-en/'
  function original(path) {
    const from=locales.find(l=>l.prefix&&(path===l.prefix||path.startsWith(l.prefix+'/')))
    const bare=(from?path.slice(from.prefix.length):path)||'/'
    return bare===enGuide?zhGuide:bare
  }
  function localize(path,key){
    const lang=lookup.get(key)
    if(!lang) throw new Error('Unknown locale '+key)
    const base=original(path)
    return key==='en'&&base===zhGuide?enGuide:lang.prefix+base
  }
  return {locales,original,localize,zhGuide,enGuide}
})([{"key":"zh","lang":"zh-TW","href":"zh-Hant","prefix":"","label":"繁體中文","short":"繁中","og":"zh_TW"},{"key":"zh-cn","lang":"zh-CN","href":"zh-Hans","prefix":"/zh-cn","label":"简体中文","short":"简中","og":"zh_CN"},{"key":"en","lang":"en","href":"en","prefix":"/en","label":"English","short":"EN","og":"en_US","target":"英语"},{"key":"ja","lang":"ja","href":"ja","prefix":"/ja","label":"日本語","short":"日本語","og":"ja_JP","target":"日语"},{"key":"ko","lang":"ko","href":"ko","prefix":"/ko","label":"한국어","short":"한국어","og":"ko_KR","target":"韩语"},{"key":"es","lang":"es","href":"es","prefix":"/es","label":"Español","short":"ES","og":"es_ES","target":"西班牙语"}]);api.current=api.locales.find(l=>l.lang===document.documentElement.lang)||api.locales[0];window.PH_I18N=api})();