/** An error whose message is safe (and useful) to show the user verbatim. */
export class ConversionError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ConversionError'
  }
}

/**
 * Converters are separate chunks fetched on first use, so they can fail to
 * arrive: the network is down, or the site was redeployed under an open tab and
 * the old chunk names are gone. Browsers word this differently.
 */
export function isLoadFailure(err) {
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported/i.test(
    err?.message ?? '',
  )
}

export const LOAD_FAILURE = 'The converter for this file could not be loaded. Check your connection, then reload the page.'
