// Certificate images as data URLs. Loaded only when the page is opened from disk,
// where WebGL is not allowed to read image files.
import crta from '../assets/crta.webp';
import adrts from '../assets/ad-rts.webp';
import crtid from '../assets/crt-id.webp';
import crtcoi from '../assets/crt-coi.webp';
import mcrta from '../assets/mcrta.webp';
import k8s from '../assets/k8s-rta.webp';
import cpia from '../assets/cpia.webp';
import csf from '../assets/csf.webp';
window.CERT_IMAGES = { crta, 'ad-rts': adrts, 'crt-id': crtid, 'crt-coi': crtcoi, mcrta, 'k8s-rta': k8s, cpia, csf };
