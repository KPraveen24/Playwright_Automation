import { ai } from '@zerostep/playwright';
import { fixture } from '../hooks/Pagefixture';
import { Page } from '@playwright/test';

// Define the config type to match zerostep's requirements
export type ZeroStepConfig = {
    page: Page;
    test: {
        step: <T>(title: string, body?: () => Promise<T> | T) => Promise<T>;
    };
};

// Create global config object
// Helper function to build and return the config at runtime
export function getAIConfig(): ZeroStepConfig {
    if (!fixture.page) {
        throw new Error('fixture.page is not initialized. Ensure your test hooks assign fixture.page before calling getAIConfig()');
    }

    return {
        page: fixture.page,
        test: {
            step: async <T>(title: string, body?: () => Promise<T> | T): Promise<T> => {
                console.log(`Step: ${title}`);
                if (body) {
                    return body();
                }
                return undefined as unknown as T;
            }
        }
    };
}