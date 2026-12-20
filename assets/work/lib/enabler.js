(function(w){var ev={INIT:'init',PAGE_LOADED:'pageloaded',VISIBLE:'visible',ORIENTATION:'orientation',EXIT:'exit',HOSTPAGE_SCROLL:'hostpagescroll',FULLSCREEN_SUPPORT:'fullscreensupport',EXPAND_START:'expandstart',COLLAPSE_START:'collapsestart',FULLSCREEN_EXPAND_START:'fullscreenexpandstart',FULLSCREEN_COLLAPSE_START:'fullscreencollapsestart'};
var fired={},L={},noop=function(){};
function fire(t){fired[t]=1;(L[t]||[]).slice().forEach(function(f){try{f({type:t})}catch(e){console.error(e)}})}
var cfg={isInCreativeToolsetContext:function(){return false},isInterstitial:function(){return false},getEnvironment:noop,getExitUrl:noop};
w.studio={events:{StudioEvent:ev},module:{ModuleId:{GDN:'gdn',VIDEO:'video'}},sdk:{gdn:{getConfig:function(){return cfg}},hasInitialized:function(){return true}},video:{Reporter:{attach:noop,detach:noop}},common:{Environment:{Type:{LIVE:1}}}};
w.Enabler={isInitialized:function(){return !!fired.init},isPageLoaded:function(){return !!fired.pageloaded},isVisible:function(){return !!fired.visible},isServingInLiveEnvironment:function(){return false},
addEventListener:function(t,f){(L[t]=L[t]||[]).push(f)},removeEventListener:function(t,f){L[t]=(L[t]||[]).filter(function(g){return g!==f})},
loadModule:function(m,f){f&&setTimeout(f,0)},queryFullscreenSupport:function(){},getParameter:function(){return null},getUrl:function(u){return u},
exit:noop,exitOverride:noop,dynamicExit:noop,counter:noop,startTimer:noop,stopTimer:noop,reportManualClose:noop,close:noop,setProfileId:noop,setDevDynamicContent:noop,setResponsiveExpanding:noop,setResponsiveSize:noop,
requestExpand:noop,finishExpand:noop,requestCollapse:noop,finishCollapse:noop,requestFullscreenExpand:noop,finishFullscreenExpand:noop,requestFullscreenCollapse:noop,finishFullscreenCollapse:noop};
function boot(){setTimeout(function(){fire('init');setTimeout(function(){fire('pageloaded');fire('visible')},30)},30)}
document.readyState==='complete'?boot():w.addEventListener('load',boot);})(window);
