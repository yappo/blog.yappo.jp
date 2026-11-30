title: YAPC::Tokyo 2026 に出演してきたのと感想とか #yapcjapan
tags: yapc, yapcjapan, perl, z80, z80perl, chatgpt, astra, muse, rubykaigi, larrywall, inao, diary
はいみなさんこんにちは。
先週末に開催されていた YAPC::Tokyo 2026 で
[Yet Another Perl Computer は誰が作ってもよい ~ Z80 CPU で動く Perl VM を作る話 ~ by Yappo](https://fortee.jp/yapc-tokyo-2026/proposal/71ae6e0f-377e-4a64-8675-f980ccedb326)
という題でブラウザ上で動く Z80 マシンの上で動く Perl 言語処理系を作った時の話をしてきました。
リファレンスは Perl 5.44.0 です。

思ってた以上の方に来て頂きありがとうございました。

``` perl
use strict;
use warnings;
use utf8;
```

あたりは対応してますし、 Pure Perl な CPAN Module も一定動きそうです。が、 OS 固有の命令やらなんやらむづかしいのは動かないけど  open して仮想ファイルを読み書きできます。

<iframe src="https://yappo.github.io/z80perl/yapcjapan2026-slide/" title="Yet Another Perl Computer は誰が作ってもよい" width="800" height="450" style="display:block;width:100%;max-width:800px;height:auto;aspect-ratio:16/9;border:0" allow="clipboard-write" allowfullscreen="allowfullscreen"></iframe>
[https://yappo.github.io/z80perl/yapcjapan2026-slide/](https://yappo.github.io/z80perl/yapcjapan2026-slide/)

### 作ったものためせるよ
簡易版のコンソールを以下に貼ってます。ここにコード書くだけで実際にソース解析やOPコードずつステップで動かせます。
<iframe src="https://yappo.github.io/z80perl/?stage" title="Z80Perl 発表用コンソール" width="600" style="display:block;width:100%;max-width:800px;height:800px;border:0" allow="clipboard-write" allowfullscreen="allowfullscreen"></iframe>
[https://yappo.github.io/z80perl/](https://yappo.github.io/z80perl/) を開いてもらったら、もっと詳細に出てきます。
サンプルコードも以下のように膨大にあるので遊んでみてください。
<div style="max-width: 320px">
![](photo-8011b895-162e-492c-90d4-5bf2249e958c.png)
</div>

## 資料準備

[https://github.com/yappo/z80perl](https://github.com/yappo/z80perl)ここに全部あります。
見たらわかるんですが
![](photo-3ed74b7d-9a06-4d91-abcb-28b91bc2b633.png)
first commit がこれなんで CfP 出した後から作り出してます。
いわゆるカンファレンス駆動開発ってやつですね！カンファレンスがあるとこういう新しい何かが生まれるので開催してたらいいと思ってます。

### 始まる前の挫折
CfP 出す直前に「もうこれちょー完璧じゃん！！どう？？フィードバックして！！」ってチャッピーに話したんですよ。そしたら聞いてくださいよ「takesako さんが[1時間で作るPerlOS: Yet Another Perl Computer](https://fortee.jp/yapc-tokyo-2026/proposal/eba7e3d3-9d71-4357-9b83-4cb9a096cf7b)ってやつ出してます。一緒じゃありませんか？」って言ってきたんですよ。焦りましたね。全く同じワード。

takesako さんはリアルデバイスだしOSだから多分大丈夫大丈夫と呪文を詠唱しながらボタン推しましたね。。。

一応お疲れの気持ちでスポンサーチケット買ってたけど、お気持ちなので特段返金せずリスバン２つ付けて参加してました。

### もともと基礎技術を作ってた

元々[z80emu](https://github.com/yappo/z80emuweb)というブラウザで動くCPUを作ってたのですが、なんか知らんけど YAPC::Japan はこれで最後！解散ライブです！会場も全体制が解散したところと同じビッグサイトです！！っていう話になったんで何かだそう。俺には Z80 がある！ Perl でも実装してその話をしよう！となったのでした。

z80emu はなんかド派手なUIでポケコン上でBASIC書いたりZ80アセンブリ書いたりして、CPUの内部状態をさらに強烈にモニタリングできるというすごいやつです。
<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">生成AIで作ってる最中の Z80 エミュレータさん、BASICインタプリタをZ80マシン語で動くようにしてみた。
ちゃんとCPU動いてるの視覚化でゲーミングCPUにしてみたよ！Gaming CPU!!
生で触ってコンピュータが動く原理が理解できる環境になったかなあ実装足りてない部分はあるが

https://t.co/AMoqCTEQrK https://t.co/8L0omoNCJB</p>&mdash; 🌸Kazuhiro OSAWA (@Yappo) <a href="https://x.com/Yappo/status/2028992900303077546?ref_src=twsrc%5Etfw">March 4, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

まだまだこのころは ChatGPT Plus 使ってゆるくまったり作り込んでいたのですよねー

### エンジンかかった
さて、本番まであと2ヶ月しかない。なんか Plus プランでも5時間制限戻ってきた、、ヒャッハー状態でぶん回せない困った。。。いい加減課金しよう。。。。。ってことで課金を初めて作り出すようになったのでした。

細かい開発記録、技術方針の意思決定や諸々は z80perl の方に全て残ってるので気になる方は git clone してお使いのAIに聞いてみてください。

作ってくうちに OpenAI の方もだいぶコスパ良くなってはいるんですが、**ブラウザの中で動くZ80の上で動くPerl実装**なんてAIとか誰も知らないので、細かく指示しないとうまく動かないことも多かったのですね。。AIの限界ってやつ。

とはいえ、最初は制御構文とか変数処理とか出力処理くらいまで作れたら御の字だなーと思ってたんですが、だから proposal もあんな薄かったんですが、 Astra さんがノリノリでいっぱい機能作ってくれて思った以上の高機能になってしまってどうしたらいいかわからないままスライドが膨らんで肝心なこと言えなかった大敗北。

### パフォーマンスチューニング
割とチューニングはいっぱいしてて、最初は64KBのメモリ領域の中だけで動く実装だったのですが、さっきの通り機能が山ほど増えてメモリが足りなくなってきたのでメモリバンク処理とか入れたら、メモリ配置効率や切り替え処理が遅いのなんので数日かけて最適化ぶん回したりしてました。

その後もちょいちょい多角的に調整していて、やや効率悪いのを細かく効率化していました。

### Muse の登場
なんとなく Muse にも最適化お願いして PR 出して Astra にレビューしてもらったり、今度は Astra が書いた資料の最終調整を Muse に「人間的にどうよ？」ってレビューしてもらって Astra の PR にレビューコメント書いてもらって修正のループとか回してみたりしました。

わりと Muse あり。

![めっちゃママ](photo-777ef3e6-234a-4217-8d71-aef189af498a.png)

![あんたの話良くわからんから散歩してたわのママ](photo-042339fc-b3ab-490e-8447-815dc2d08469.png)

## Day 1 の Perl Hackers Hub のやつ
1日目は踊り場のほうで inao さん主催のコーナーの方に出ておりましたが、どう始まるんだろうと思いつつもどういう意図で発案したのかの解説をしてから[JPerl Advent Calendar](https://perl-users.jp/articles/advent-calendar/2008/)の大成功があったからこそ商業誌でも再現したのである、なので tokuhirom にマイクを渡してください。といって客席にマイクが渡るようになったところで勝ちでした。

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">踊り場の様子です #yapcjapan踊り場 #yapcjapan https://t.co/idnylRKxYq</p>&mdash; yapcjapan (@yapcjapan) <a href="https://x.com/yapcjapan/status/2126551127546356040?ref_src=twsrc%5Etfw">November 28, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

Perlコミュニティー発祥として面白おかしく毎年成功を納めるうちに他の分野にも広がっていて、今やエンジニア年末の風物詩として誰しもが気に掛ける文化になっているのもなんともはや。
詳しくはそんむーさんの[技術系アドベントカレンダーの歴史に思うこと](https://perl-users.jp/articles/advent-calendar/2008/)でもみてください。

まぁ、あんま昔話ばっかりしてても良くないんですが、たまーにみんな集まって振り返って騒いぐのもええんじゃないっすかねー
とにかく牧さんが活き活きしてたのがとてもよかったですね！

### 前もやったよね？
YAPC::Asia 2011 で [Perl Hackers Hub の舞台裏 (side story of Perl Hackers Hub on WEB+DB PRESS)](https://yapcasia.org/2011/talk/51.html) をやりはしたけどね。
当時は絶賛連載中で俺が新しい著者を掘り当てようの会だったから、まぁ全然別。

客席巻き込むスタイルだけは同じだけどw

### (俺の中での)ことの始まり
さてこの企画、俺的なきっかけとして。
いろいろあって kamipo さんの勇姿を見届けるために[名古屋Ruby会議05](https://regional.rubykaigi.org/nagoya05/)に行ったのですが

![Keynote を開始する時の kamipo さんの勇姿](photo-35aa52ed-0e51-47cc-a135-ef6248958ac0.png)

そこの懇親会会場でたまたま inao さんと会って「こんどの YAPC で Perl Hackers Hub のなんかやりたいんだよねーやりません？」と、ふわっとした話があって雑に OK していたら1週間前に「やれる！！やれるぞーー！」という連絡がきたので集まることになったのでした。

![懇親会の味仙でろくろを回す kamipo さん(inao さんのなかった)](photo-4ad6129d-6b18-4e09-8b8a-46509096c1af.png)


<div style="max-width: 160px">
![こちらは懇親会から帰る途中に奇遇にも遭遇した当時推してた咲良早桜さん](photo-d3cdb1a7-d3b1-4d80-9ff7-7ea7e9a13e91.png)
  </div>



## 参加者として
**あとで書く**

ひろむのむっつはよかった YAPC で Perl の未来の話と思わせといて未来を今すぐ提供してて今回いちばん YAPC たる YAPC らしいトークじゃん？？？

よーわからんけど Larry が一番興奮してたんじゃないん？

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">mutsu 1.0.0 がリリースされたと聞いて大歓喜する Larry Wall をシェアしておきますね #yapcjapan https://t.co/AW2i4FPu5b</p>&mdash; 🌸Kazuhiro OSAWA (@Yappo) <a href="https://x.com/Yappo/status/2126933782913826979?ref_src=twsrc%5Etfw">November 29, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

### Larry
![2010年の時](photo-34a71b27-f361-41d3-8adc-55e0291b14dd.png)

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">特典会列が出来てたので Perl hero とツーショ撮ってきました #yapcjapan https://t.co/25CHL3KpHe</p>&mdash; 🌸Kazuhiro OSAWA (@Yappo) <a href="https://x.com/Yappo/status/2126580811390648790?ref_src=twsrc%5Etfw">November 28, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>
ことし

## ぼくと東京ビックサイト
[チャッピーでページ作れる](https://yappo-profile.yappogpt.chatgpt.site/)ようになった時に作らせて気がついたんだけど、デビュー会場がビックサイトだったんですよね。なのでなんか意味はある場所。その後に miyagawa さんから声かかって Shibuya.pm で話したというやつ。

![](photo-efe14ff2-492c-493b-b44e-c4835adbd2e7.png)

YAPC::Asia 最後の時の俺はどうだったかなと思って調べたけど無だった。。
![最後だから Dan さんに感謝する use dan; の LT をしたんだなというのだけわかった](photo-bd94ad5b-8f01-403f-9425-1ec1709cb5ce.png)

## さいごに
ということで「YAPCは誰が開催してもよい」という気持ちでプレゼンしてきました。

moznion がんばってねん〜

![現体制YAPC::Japan終演の図](photo-5b700d15-ddf5-4ab0-960a-8f62deb3755d.png)