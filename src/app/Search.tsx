
'use client'

import { useEffect, useState } from "react"
import { ImageType } from "../types"
import Results from "../Components/Results"
import { artFetcher } from "../getArt"

const Search = () => {
    const [error, setError] = useState<string | null>(null)
    const [search, setSearch] = useState('')
    const [searchInputValue, setSearchInputValue] = useState('')
    const [data, setData] = useState([] as ImageType[])
    const [isLoading, setIsLoading] = useState(true)

    
    useEffect(() => {
    const controller = new AbortController()

    async function loadArt() {
        setIsLoading(true)
        setError(null)

        try {
        const results = await artFetcher(search, controller.signal)
        setData(results)
        } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            return;
        }

        setError(
            error instanceof Error ? error.message : 'Unable to load artwork.'
        )
        } finally {
        if (!controller.signal.aborted) {
            setIsLoading(false)
            setError(null)
        }
        }
    }

  void loadArt()

  return () => controller.abort()
}, [search])

    return (
        <div style={{ margin: '1em' }}>
            <form
                role="search"
                onSubmit={(event) => {
                    event.preventDefault()
                    const query = searchInputValue.trim()

                    if (query) {
                        setSearch(query)
                    }
                }}>
                <label htmlFor="art-search">Search artworks</label>
                <input
                    id="art-search"
                    type="search"
                    value={searchInputValue}
                    onChange={(event) => setSearchInputValue(event.target.value)}
                />
                <button type="submit" disabled={!searchInputValue.trim()}>
                    Search
                </button>
            </form>
            <p>&nbsp;</p>
            {error && 'There was an error fetching the art.'}
            {isLoading 
                ? 'Loading ...'
                : !data.length && 'No results.'
            }
            <Results isLoading={isLoading} data={data} />
        </div>

    )
}

export default Search

