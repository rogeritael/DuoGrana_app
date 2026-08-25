import Constants from 'expo-constants'
import { router } from 'expo-router'
import { Platform } from 'react-native'
import VersionCheck from 'react-native-version-check'

export async function checkUpdate(){
    try {
        const androidPackageName = Constants.expoConfig?.android?.package
        if(!androidPackageName) return
        
        const currentVersion = Constants.expoConfig?.version
        if(!currentVersion) return

        const latestVersion = await VersionCheck.getLatestVersion({
            provider: Platform.OS === "android" ? "playStore" : "appStore",
            packageName: Platform.OS === "android" ? androidPackageName : "",
        })

        const needUpdate = latestVersion > currentVersion 
        
        if(needUpdate){
            router.push('/Update')
        }
        return
    }catch(err){
        console.log('err: '+err)
    }

}