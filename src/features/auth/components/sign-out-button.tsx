import {AppButton} from "@/shared/components";
import {useAuth} from "@clerk/expo";
import {useRouter} from "expo-router";

export function SignOutButton() {
    const {signOut} = useAuth()
    const router = useRouter()

    const handleSignOut =async () => {
        try{
            await signOut()
            router.replace("/sign-in");
        }catch(err){
            console.log("error signing out", JSON.stringify(err, null, 2));
        }
    }

    return(
        <AppButton title={"Sign Out"} onPress={handleSignOut}/>
    )
}