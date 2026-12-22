## Run locally
```
npx expo start --dev-client    
```

## Release eas
```
eas update --channel <BRANCH_NAME> --message "<MESSAGE>"
```

## Build
```
eas build --profile <ENVIRONMENT> --platform <PLATFORM>

ENVIRONMENT: development, production
PLATFORM: android, ios
```