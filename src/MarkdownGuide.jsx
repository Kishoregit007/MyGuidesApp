import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './MarkdownGuide.css'

export default function MarkdownGuide({ source, title }) {
  const [markdown, setMarkdown] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    fetch(source)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Unable to load guide (${response.status})`)
        }
        return response.text()
      })
      .then(text => {
        if (isMounted) setMarkdown(text)
      })
      .catch(fetchError => {
        if (isMounted) setError(fetchError.message)
      })

    return () => {
      isMounted = false
    }
  }, [source])

  if (error) {
    return <div className="markdown-guide markdown-guide-error">{error}</div>
  }

  if (!markdown) {
    return <div className="markdown-guide markdown-guide-loading">Loading {title}...</div>
  }

  return (
    <article className="markdown-guide">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ children, href, title: linkTitle }) => (
            <a href={href} title={linkTitle} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          )
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  )
}

export function HomekeeperGuide() {
  return <MarkdownGuide source="/Homekeeper_Guide.md" title="Homekeeper Guide" />
}
