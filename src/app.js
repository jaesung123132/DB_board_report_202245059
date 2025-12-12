const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const methodOverride = require('method-override');

const app = express();
const port = 3002;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


/* 노트북 환경에서 method-override를 인식하지 못해 아래 코드처럼 작성했습니다. */

// 2. method-override 실행 (req.body를 읽어야 하므로 body 파서 뒤에)
app.use(methodOverride(function (req, res) {
    if (req.body && typeof req.body === 'object' && '_method' in req.body) {
        // req.body에서 _method 값을 찾아 반환합니다.
        const method = req.body._method;
        delete req.body._method; // req.body에서 _method 속성 삭제
        return method; // 이 값이 새로운 req.method가 됩니다 (예: 'PUT')
    }
}));

// 3. 기타 미들웨어
app.use('/board', express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true
}));


const indexRouter = require('./routes/index');
const borderRouter = require('./routes/border');
const searchRouter = require('./routes/search');

app.use('/board', indexRouter);
app.use('/board/border', borderRouter);
app.use('/board/search', searchRouter);



app.listen(port, () => {
    console.log(`http://localhost:${port} 에서 서버 가동중입니다.`)
})