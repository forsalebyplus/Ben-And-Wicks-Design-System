export type Face = 'gold'|'emerald'|'ruby'|'sapphire'|'violet'|'white'|'black';
export type Bezel = 'gold'|'rose'|'chrome'|'bronze'|'nickel';
export const faces = {
 gold: {cap:require('./assets/cap-gold.png'),pressed:require('./assets/cap-pressed-gold.png'),light:require('./assets/light-gold.png'),halo:require('./assets/halo-gold.png'),label:'#351800'},
 emerald: {cap:require('./assets/cap-emerald.png'),pressed:require('./assets/cap-pressed-emerald.png'),light:require('./assets/light-emerald.png'),halo:require('./assets/halo-emerald.png'),label:'#fff8e7'},
 ruby: {cap:require('./assets/cap-ruby.png'),pressed:require('./assets/cap-pressed-ruby.png'),light:require('./assets/light-ruby.png'),halo:require('./assets/halo-ruby.png'),label:'#fff8e7'},
 sapphire: {cap:require('./assets/cap-sapphire.png'),pressed:require('./assets/cap-pressed-sapphire.png'),light:require('./assets/light-sapphire.png'),halo:require('./assets/halo-sapphire.png'),label:'#fff8e7'},
 violet: {cap:require('./assets/cap-violet.png'),pressed:require('./assets/cap-pressed-violet.png'),light:require('./assets/light-violet.png'),halo:require('./assets/halo-violet.png'),label:'#fff8e7'},
 white: {cap:require('./assets/cap-white.png'),pressed:require('./assets/cap-pressed-white.png'),light:require('./assets/light-white.png'),halo:require('./assets/halo-white.png'),label:'#14171b'},
 black: {cap:require('./assets/cap-black.png'),pressed:require('./assets/cap-pressed-black.png'),light:require('./assets/light-black.png'),halo:require('./assets/halo-black.png'),label:'#f9f8f5'}
};
export const bezels = {
 gold: require('./assets/housing-gold.png'),
 rose: require('./assets/housing-rose.png'),
 chrome: require('./assets/housing-chrome.png'),
 bronze: require('./assets/housing-bronze.png'),
 nickel: require('./assets/housing-nickel.png')
};
