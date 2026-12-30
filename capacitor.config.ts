import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = { appId:'com.kaziabdurrahim.glyphix', appName:'Glyphix', webDir:'out', plugins:{SplashScreen:{launchAutoHide:false,backgroundColor:'#11141a',showSpinner:false},StatusBar:{overlaysWebView:false,backgroundColor:'#11141a'},Keyboard:{resize:'native' as never}}};
export default config;
