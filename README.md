# 管理画面更新時
- html、cssの画像ファイルのパスを一括置換する
    - 「assets/img/〜」→「{{ file_root_path }}/lp_trial/img/〜」
    - 「../img/〜」→「{{ file_root_path }}/lp_trial/img〜」

#　ローカル環境でフォームのcss調整をする時
- 「index.html」の15、16行目の本番環境のcss読み込みのコメントアウトを外す（本番環境のcssが優先されてしまうため通常時はコメントアウトして編集する）
