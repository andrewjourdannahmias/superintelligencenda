// Operator-only tool. Run from a private terminal after verifying the purchaser.
// No credentials, document text, email addresses or transfer codes are sent to stdout logs by the Worker.
import {randomBytes,createHash} from 'node:crypto';
import {createInterface} from 'node:readline/promises';
import {stdin,stdout} from 'node:process';
if(!stdin.isTTY || !stdout.isTTY)throw Error('Use a private interactive terminal.');
const ui=createInterface({input:stdin,output:stdout});
try{
    const session=(await ui.question('Verified live Stripe checkout session ID: ')).trim();
    if(!/^cs_live_[A-Za-z0-9]{12,180}$/.test(session))throw Error('Invalid live session.');
    if(await ui.question('Verified payment, identity via the original receipt email and transfer request? Type YES: ')!=='YES')throw Error('Not approved.');
    const code=randomBytes(32).toString('hex');
    const digest=createHash('sha256').update(code).digest('hex');
    console.log('Run this single SQL statement in the restricted delivery D1 console:');
    console.log("UPDATE licensed_devices SET approval_hash='"+digest+"',expires_at=unixepoch()+900 WHERE order_id IN (SELECT id FROM orders WHERE session_id='"+session+"' AND status='paid') RETURNING order_id,revision,expires_at;");
    if(await ui.question('Confirm exactly one matching row and the correct order. Type YES: ')!=='YES')throw Error('Issue a new approval if needed.');
    console.log('Send only to the verified original purchaser channel. Expires after 15 minutes. Do not log.');
    console.log(code);
} finally {ui.close();}
