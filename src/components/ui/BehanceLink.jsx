import { SITE } from '../../data/site.js'
import UnderlineLink from './UnderlineLink.jsx'

/* Link to the Behance profile, opened in a new tab. */
export default function BehanceLink(props) {
  return <UnderlineLink href={SITE.behanceUrl} newTab srHint="(opens Behance in a new tab)" {...props} />
}
