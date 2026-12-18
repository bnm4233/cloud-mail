<template>
  <div class="content-box" ref="contentBox">
    <div ref="container" class="content-html"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { sanitizeEmailHtml } from '@/utils/email-html.js'

const BLOCKED_TAGS = new Set(['SCRIPT', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META', 'BASE', 'FRAME'])

const HOST_CSS = `
  :host {
    all: initial;
    width: 100%;
    height: 100%;
    font-family: Inter, 'Helvetica Neue', Helvetica, 'PingFang SC',
                'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: #13181D;
    word-break: break-word;
  }

  h1, h2, h3, h4 {
    font-size: 18px;
    font-weight: 700;
  }

  p {
    margin: 0;
  }

  a {
    text-decoration: none;
    color: #0E70DF;
  }

  .shadow-content {
    background: #FFFFFF;
    width: fit-content;
    height: fit-content;
    min-width: 100%;
  }

  img:not(table img) {
    max-width: 100%;
    height: auto !important;
  }

  .shadow-ad-slot {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    margin: 24px 0;
    padding: 16px 0;
    border-top: 1px solid #e6e8eb;
    border-bottom: 1px solid #e6e8eb;
  }

  .shadow-ad-iframe {
    width: 100%;
    max-width: 600px;
    min-height: 120px;
    border: none;
    background: transparent;
  }
`

const props = defineProps({
  html: {
    type: String,
    required: true
  },
  adDoc: {
    type: String,
    default: ''
  }
})

const container = ref(null)
const contentBox = ref(null)
let shadowRoot = null
let adHeightTimer = null

function makeAdNode() {
  const slot = document.createElement('div')
  slot.className = 'shadow-ad-slot'
  const iframe = document.createElement('iframe')
  iframe.className = 'shadow-ad-iframe'
  iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms')
  iframe.setAttribute('scrolling', 'no')
  iframe.setAttribute('frameborder', '0')
  iframe.referrerPolicy = 'no-referrer'
  iframe.srcdoc = props.adDoc
  slot.appendChild(iframe)
  return slot
}

function syncAdHeight() {
  clearInterval(adHeightTimer)
  let tries = 0
  adHeightTimer = setInterval(() => {
    const frame = shadowRoot?.querySelector('.shadow-ad-iframe')
    if (!frame) {
      clearInterval(adHeightTimer)
      return
    }
    try {
      const h = frame.contentDocument?.body?.scrollHeight || 0
      if (h > 0) frame.style.height = h + 'px'
    } catch (e) {}
    if (++tries >= 20) clearInterval(adHeightTimer)
  }, 300)
}

function updateContent() {
  if (!shadowRoot) return
  clearInterval(adHeightTimer)

  const style = document.createElement('style')
  style.textContent = HOST_CSS

  const content = document.createElement('div')
  content.className = 'shadow-content'

  const doc = new DOMParser().parseFromString(sanitizeEmailHtml(props.html) || '', 'text/html')
  // 只取 CSSOM 解析后的声明。属性值里的标签不会再被当成 HTML。
  if (doc.body?.style?.cssText) {
    content.style.cssText = doc.body.style.cssText
  }

  for (const node of doc.head.querySelectorAll('style')) {
    content.appendChild(document.importNode(node, true))
  }

  const bodyNodes = [...doc.body.childNodes].filter(node =>
    !(node.nodeType === Node.ELEMENT_NODE && BLOCKED_TAGS.has(node.tagName))
  )
  // 广告插到正文开头
  if (props.adDoc) content.appendChild(makeAdNode())
  bodyNodes.forEach((node) => {
    content.appendChild(document.importNode(node, true))
  })

  // 清理正文自带的危险标签，但保留广告 iframe
  content.querySelectorAll('script,iframe,object,embed,link,meta,base,frame').forEach((node) => {
    if (node.classList?.contains('shadow-ad-iframe')) return
    node.remove()
  })

  shadowRoot.replaceChildren(style, content)

  if (props.adDoc) syncAdHeight()
}

function autoScale() {
  if (!shadowRoot || !contentBox.value) return

  const parent = contentBox.value
  const shadowContent = shadowRoot.querySelector('.shadow-content')

  if (!shadowContent) return

  const parentWidth = parent.offsetWidth

  // 测量正文宽度时排除广告位：广告 iframe 有自身最大宽度，
  // 若计入 scrollWidth 会把整封邮件错误缩小，导致手机端文字挤压。
  const adSlot = shadowContent.querySelector('.shadow-ad-slot')
  if (adSlot) adSlot.style.display = 'none'
  const childWidth = shadowContent.scrollWidth
  if (adSlot) adSlot.style.display = ''

  if (childWidth === 0) return

  const scale = parentWidth / childWidth

  const hostElement = shadowRoot.host
  hostElement.style.zoom = scale
}

onMounted(() => {
  shadowRoot = container.value.attachShadow({ mode: 'open' })
  updateContent()
  autoScale()
})

watch(() => props.html, () => {
  updateContent()
  autoScale()
})

watch(() => props.adDoc, () => {
  updateContent()
  autoScale()
})

onBeforeUnmount(() => {
  clearInterval(adHeightTimer)
})
</script>

<style scoped>
.content-box {
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: Inter, "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
}

.content-html {
  width: 100%;
  height: 100%;
}
</style>
