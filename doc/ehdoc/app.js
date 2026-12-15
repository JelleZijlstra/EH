
/**
 * Module dependencies.
 */

var express = require('express')
	, http = require('http')
	, path = require('path');

require('./helpers/proto');
var routes = require('./routes');

var app = express();

app.set('port', process.env.PORT || 3000);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', routes.index);
for(var page in routes) {
	if(routes.hasOwnProperty(page)) {
		app.get('/' + page, routes[page]);
	}
}
app.get('/classes/:class', routes.classes);

http.createServer(app).listen(app.get('port'), function() {
	console.log("Express server listening on port " + app.get('port'));
});
