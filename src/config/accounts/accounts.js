const accountConfigModules = import.meta.glob('./*/*.account.js', { eager: true });

const ACCOUNTS_REGISTRY = Object.fromEntries(
    Object.values(accountConfigModules).map((module) => {
        const account = module.default;
        return [account.accountKey, account];
    })
);

export function resolveAccountKeyFromCredentials(username = '', backendAccountKey = '') {
    if (backendAccountKey && ACCOUNTS_REGISTRY[backendAccountKey]) {
        return backendAccountKey;
    }

    const normalized = String(username).trim().toLowerCase();
    const parts = normalized.split('.');
    const candidateFromSuffix = parts.length > 1 ? parts[parts.length - 1] : normalized;

    if (ACCOUNTS_REGISTRY[candidateFromSuffix]) {
        return candidateFromSuffix;
    }

    const matchedKey = Object.keys(ACCOUNTS_REGISTRY).find((key) => normalized.includes(key));
    if (!matchedKey) {
        throw new Error('La cuenta asociada al usuario no está configurada');
    }

    return matchedKey;
}

export function getAccountDefinition(accountKey) {
    const entry = ACCOUNTS_REGISTRY[accountKey];
    if (!entry) {
        throw new Error(`No existe configuración para la cuenta "${accountKey}"`);
    }
    return entry;
}

const accountLoaders = import.meta.glob('./*/*.account.js');
const modulesLoaders = import.meta.glob('./*/modules.configuration.*.js');

export async function loadAccountConfig(slug) {
    const accountPath = `./${slug}/${slug}.account.js`;
    const modulesPath = `./${slug}/modules.configuration.${slug}.js`;

    if (!accountLoaders[accountPath]) {
        throw new Error(`Cuenta no encontrada: ${slug}`);
    }

    const [accountMod, modulesMod] = await Promise.all([
        accountLoaders[accountPath](),
        modulesLoaders[modulesPath]
            ? modulesLoaders[modulesPath]()
            : Promise.resolve({ default: { enabled: [], overrides: {} } })
    ]);

    return {
        account: accountMod.default,
        modules: modulesMod.default
    };
}
