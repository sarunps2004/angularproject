import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config'; // Pulls in the main config from above

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering() // Turns on server-side pre-building
  ]
};

// Merges both browser and server configurations together
export const config = mergeApplicationConfig(appConfig, serverConfig);