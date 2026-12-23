import './build.mjs'
const {default:app}=await import('./worker.mjs')
import assert from 'node:assert/strict'
async function call(method,params={}){
 const res=await app.fetch(new Request('https://example.org/mcp',{method:'POST',body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}))
 return (await res.json()).result
}
const [tool]=(await call('tools/list')).tools
assert.equal(tool.name,'edit_images')
assert.equal((await call('tools/call',{name:tool.name})).structuredContent.ready,true)
const uri=tool._meta.ui.resourceUri
const html=(await call('resources/read',{uri})).contents[0].text
assert.match(html,/素材裁剪/)
new Function(html.split('<script>')[1].split('</script>')[0])
console.log('MCP tool and editor resource OK')
