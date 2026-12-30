// 유입 경로: 처음 들어온 곳을 기억해 상담 신청 내용 앞에 붙인다.
(function () {
  var KEY = 'tbSource';
  var FROM = { blog: '네이버 블로그', kakao: '카카오톡', insta: '인스타그램', ad: '광고' };
  var HOSTS = [
    [/blog\.naver\.com$/, '네이버 블로그'], [/search\.naver\.com$/, '네이버 검색'], [/naver\.(com|me)$/, '네이버'],
    [/google\./, '구글'], [/daum\.net$/, '다음'], [/kakao(\.com)?$/, '카카오톡'],
    [/instagram\.com$/, '인스타그램'], [/youtube\.com$|youtu\.be$/, '유튜브']
  ];
  function detect() {
    var q = new URLSearchParams(location.search);
    var from = q.get('from') || q.get('utm_source');
    if (from && FROM.hasOwnProperty(from)) return FROM[from];
    if (q.has('NaPm') || q.has('n_media')) return '네이버 광고';
    if (q.has('gclid')) return '구글 광고';
    var host = '';
    try { host = new URL(document.referrer).hostname; } catch (e) {}
    if (!host) return '직접 방문';
    if (/(^|\.)teambro\.kr$/.test(host)) return '';
    for (var i = 0; i < HOSTS.length; i++) if (HOSTS[i][0].test(host)) return HOSTS[i][1];
    return host.slice(0, 40);
  }
  var found = detect(), saved = '';
  try {
    saved = sessionStorage.getItem(KEY) || '';
    if (!saved && found) { sessionStorage.setItem(KEY, found); }
  } catch (e) {}
  var source = saved || found || '직접 방문';
  window.tbTagMessage = function (msg) { return '[유입: ' + source + '] ' + (msg || ''); };
})();
