# Quantivora AI — Android testing prototype

This is a **starter testing app**, not a production-ready token/rewards platform.

## Included in this prototype
- Dark futuristic Quantivora dashboard
- Music prompt interface (20/30 second concept settings)
- Daily/weekly task list
- Local demo points and claim state
- Local admin demo mode to add tasks
- Wallet screen with a safe placeholder (no seed phrase/private key)
- Profile and privacy checklist
- Local persistence using AsyncStorage

## Not yet connected
- Real AI audio generation / MP3 playback
- Real Phantom wallet adapter
- Server-side accounts and task verification
- Multi-user admin panel
- Real QVRA token distribution
- Production notifications and referral tracking

These are deliberately not faked. They need secure backend services and credentials supplied by the project owner.

## Run the app
1. Install Node.js LTS and Android Studio.
2. Extract this project.
3. In this folder run:
   ```bash
   npm install
   npx expo start
   ```
4. Use Expo Go to test the interface, or open an Android emulator.
5. For an Android native build, configure EAS Build or use the Expo/Android build workflow. A signed APK requires a signing/build setup.

## Build an installable APK with EAS
1. Create an Expo account.
2. Install EAS CLI: `npm install -g eas-cli`
3. Run `eas login`
4. Run `eas build:configure`
5. Add an `eas.json` with an APK profile:
   ```json
   {
     "build": {
       "preview": {
         "android": {
           "buildType": "apk"
         }
       }
     }
   }
   ```
6. Run `eas build -p android --profile preview`.

## Security notes
- Never put API keys, Supabase service-role keys, wallet secrets, or private keys in the app or a public GitHub repository.
- Do not request a wallet seed phrase. Wallet signing should happen in the user's wallet app after explicit review.
- The admin switch in this prototype is **not authentication**. It is only a local UI demo. Do not distribute this build as a live rewards app.
- Task claims and points are stored on the device and can be modified by the user. Production rewards must be verified and recorded server-side with row-level security and anti-abuse controls.
- No location, contacts, SMS, microphone, or photo-library permissions are declared by this app.

## Suggested production architecture
- Supabase Auth for user accounts
- Supabase Postgres with Row Level Security for tasks, claims, points and referrals
- Server/Edge Functions for task verification and reward accounting
- A server-side AI provider integration with quotas and abuse protection
- Official Solana wallet adapter/deep-link flow for wallet connection
- Admin access controlled by server-side roles, never by a client-side toggle


## Build APK from an Android phone (GitHub Actions route)
1. Create an Expo account at https://expo.dev/ and a GitHub account at https://github.com/.
2. Upload the extracted project files (including the hidden `.github/workflows/android-apk.yml` folder and `eas.json`) to a new GitHub repository.
3. In Expo account settings, create an access token. Add it in GitHub: repository → Settings → Secrets and variables → Actions → New repository secret; name it `EXPO_TOKEN`. Never publish the token in code or chat.
4. In the GitHub repository, open Actions → “Build Quantivora Android APK” → Run workflow.
5. When the build completes, open the EAS build link in the workflow logs/dashboard and download the APK.
This requires an internet connection and Expo/GitHub accounts. GitHub Actions usage and EAS build quotas may have limits.
