import assert from 'node:assert/strict';
import {accountHtml,memberName,oauthRequest,authErrorMessage,MEMBER_GUIDANCE,signupHtml,signupValidation} from './src/account.js';

const user={id:'member-1',user_metadata:{name:'Google player'}};
assert.equal(memberName(user),'Google player');
const member=accountHtml(user);assert.ok(member.includes('href="#tester"'));assert.ok(member.includes('href="#developer"'));assert.ok(member.includes('테스터 · 개발자'));
assert.ok(!member.includes('#admin'));
assert.ok(accountHtml({...user,user_metadata:{name:'<img onerror=evil>'}}).includes('&lt;img'));
const ready=accountHtml(null,{}, {google:true,naver:false});
assert.match(ready,/data-social="google" >/);assert.match(ready,/data-social="naver" disabled/);
assert.ok(!ready.includes('등록된 테스트 계정'));
assert.ok(accountHtml(null,{}, {google:true,naver:true}).includes('네이버 로그인은 현재 등록된 테스트 계정만 이용할 수 있습니다.'));
assert.ok(!accountHtml(null,{}, {google:true,naver:true,testMode:false}).includes('등록된 테스트 계정'));
assert.equal(oauthRequest('google','https://playtest-match.vercel.app/?next=https://evil.example').options.redirectTo,'https://playtest-match.vercel.app');
assert.equal(oauthRequest('naver','https://playtest-match.vercel.app').provider,'custom:naver');
assert.throws(()=>oauthRequest('unknown','https://playtest-match.vercel.app'));
assert.ok(!authErrorMessage({message:'secret provider response'}).includes('secret'));

// Signing up is a separate route; pressing Enter in the login form cannot sign up.
assert.match(ready,/href="\/signup\/"/);
assert.ok(!ready.includes('name="nickname"'));
assert.ok(!ready.includes('value="signup"'));
assert.match(ready,/data-account-form="login"/);
const signup=signupHtml(null,{google:true,naver:true});
assert.match(signup,/autocomplete="new-password"/);
assert.match(signup,/name="confirmation"/);
assert.match(signup,/data-account-form="signup"/);
assert.ok(!signup.includes('value="login"'));
const invalid=new Map([['loginId','Example_1'],['nickname','테스터'],['password','test-password'],['confirmation','different']]);
assert.ok(signupValidation(invalid));invalid.set('confirmation','test-password');assert.equal(signupValidation(invalid),'');
for(const [password,accepted] of [['a'.repeat(7),false],['a'.repeat(8),true],['a'.repeat(16),true],['a'.repeat(17),false],['Pass123!',true],['Password한',false],['Passwordㄱ',false],['Passwordé',false],['Password🔑',false],['Pass 123',false],['Pass123!\n',false]]){
 invalid.set('password',password);
 invalid.set('confirmation',password);
 assert.equal(signupValidation(invalid)==='',accepted);
}
invalid.set('nickname','   ');assert.ok(signupValidation(invalid));
assert.ok(!signupHtml(null,{},'', '<img onerror=evil>').includes('<img'));
assert.ok(!signupHtml(null,{},'', 'test@example.com').includes('data-account-form'));
assert.ok(!signupHtml(user).includes('data-account-form'));
const fields=['loginId','password','confirmation','nickname','email'];
assert.deepEqual([...signup.matchAll(/<input [^>]*name="([^"]+)"/g)].map(match=>match[1]),fields);
assert.match(ready,/name="identifier"/);
invalid.set('nickname','테스터');
for(const id of ['abc','_test','사용자123','test@email']) {
 invalid.set('loginId',id);
 assert.ok(signupValidation(invalid));
}

console.log('PASS member access, signup and OAuth redirect options');
