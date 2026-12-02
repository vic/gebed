(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.dx.br === region.X.br)
	{
		return 'on line ' + region.dx.br;
	}
	return 'on lines ' + region.dx.br + ' through ' + region.X.br;
}



// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (value.hasOwnProperty(key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.ey,
		impl.fs,
		impl.fg,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		av: func(record.av),
		co: record.co,
		cg: record.cg
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.av;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.co;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.cg) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.ey,
		impl.fs,
		impl.fg,
		function(sendToApp, initialModel) {
			var view = impl.b;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.ey,
		impl.fs,
		impl.fg,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.ck && impl.ck(sendToApp)
			var view = impl.b;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.a$);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.W) && (_VirtualDom_doc.title = title = doc.W);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.eW;
	var onUrlRequest = impl.eX;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		ck: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.di === next.di
							&& curr.cY === next.cY
							&& curr.dg.a === next.dg.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		ey: function(flags)
		{
			return A3(impl.ey, flags, _Browser_getUrl(), key);
		},
		b: impl.b,
		fs: impl.fs,
		fg: impl.fg
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { et: 'hidden', d_: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { et: 'mozHidden', d_: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { et: 'msHidden', d_: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { et: 'webkitHidden', d_: 'webkitvisibilitychange' }
		: { et: 'hidden', d_: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		dr: _Browser_getScene(),
		x: {
			aC: _Browser_window.pageXOffset,
			af: _Browser_window.pageYOffset,
			dO: _Browser_doc.documentElement.clientWidth,
			bm: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		dO: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		bm: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			dr: {
				dO: node.scrollWidth,
				bm: node.scrollHeight
			},
			x: {
				aC: node.scrollLeft,
				af: node.scrollTop,
				dO: node.clientWidth,
				bm: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			dr: _Browser_getScene(),
			x: {
				aC: x,
				af: y,
				dO: _Browser_doc.documentElement.clientWidth,
				bm: _Browser_doc.documentElement.clientHeight
			},
			ag: {
				aC: x + rect.left,
				af: y + rect.top,
				dO: rect.width,
				bm: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}



// SEND REQUEST

var _Http_toTask = F3(function(router, toTask, request)
{
	return _Scheduler_binding(function(callback)
	{
		function done(response) {
			callback(toTask(request.j.a(response)));
		}

		var xhr = new XMLHttpRequest();
		xhr.addEventListener('error', function() { done($elm$http$Http$NetworkError_); });
		xhr.addEventListener('timeout', function() { done($elm$http$Http$Timeout_); });
		xhr.addEventListener('load', function() { done(_Http_toResponse(request.j.b, xhr)); });
		$elm$core$Maybe$isJust(request.fq) && _Http_track(router, xhr, request.fq.a);

		try {
			xhr.open(request.eI, request.l, true);
		} catch (e) {
			return done($elm$http$Http$BadUrl_(request.l));
		}

		_Http_configureRequest(xhr, request);

		request.a$.a && xhr.setRequestHeader('Content-Type', request.a$.a);
		xhr.send(request.a$.b);

		return function() { xhr.c = true; xhr.abort(); };
	});
});


// CONFIGURE

function _Http_configureRequest(xhr, request)
{
	for (var headers = request.es; headers.b; headers = headers.b) // WHILE_CONS
	{
		xhr.setRequestHeader(headers.a.a, headers.a.b);
	}
	xhr.timeout = request.fk.a || 0;
	xhr.responseType = request.j.d;
	xhr.withCredentials = request.dR;
}


// RESPONSES

function _Http_toResponse(toBody, xhr)
{
	return A2(
		200 <= xhr.status && xhr.status < 300 ? $elm$http$Http$GoodStatus_ : $elm$http$Http$BadStatus_,
		_Http_toMetadata(xhr),
		toBody(xhr.response)
	);
}


// METADATA

function _Http_toMetadata(xhr)
{
	return {
		l: xhr.responseURL,
		fe: xhr.status,
		ff: xhr.statusText,
		es: _Http_parseHeaders(xhr.getAllResponseHeaders())
	};
}


// HEADERS

function _Http_parseHeaders(rawHeaders)
{
	if (!rawHeaders)
	{
		return $elm$core$Dict$empty;
	}

	var headers = $elm$core$Dict$empty;
	var headerPairs = rawHeaders.split('\r\n');
	for (var i = headerPairs.length; i--; )
	{
		var headerPair = headerPairs[i];
		var index = headerPair.indexOf(': ');
		if (index > 0)
		{
			var key = headerPair.substring(0, index);
			var value = headerPair.substring(index + 2);

			headers = A3($elm$core$Dict$update, key, function(oldValue) {
				return $elm$core$Maybe$Just($elm$core$Maybe$isJust(oldValue)
					? value + ', ' + oldValue.a
					: value
				);
			}, headers);
		}
	}
	return headers;
}


// EXPECT

var _Http_expect = F3(function(type, toBody, toValue)
{
	return {
		$: 0,
		d: type,
		b: toBody,
		a: toValue
	};
});

var _Http_mapExpect = F2(function(func, expect)
{
	return {
		$: 0,
		d: expect.d,
		b: expect.b,
		a: function(x) { return func(expect.a(x)); }
	};
});

function _Http_toDataView(arrayBuffer)
{
	return new DataView(arrayBuffer);
}


// BODY and PARTS

var _Http_emptyBody = { $: 0 };
var _Http_pair = F2(function(a, b) { return { $: 0, a: a, b: b }; });

function _Http_toFormData(parts)
{
	for (var formData = new FormData(); parts.b; parts = parts.b) // WHILE_CONS
	{
		var part = parts.a;
		formData.append(part.a, part.b);
	}
	return formData;
}

var _Http_bytesToBlob = F2(function(mime, bytes)
{
	return new Blob([bytes], { type: mime });
});


// PROGRESS

function _Http_track(router, xhr, tracker)
{
	// TODO check out lengthComputable on loadstart event

	xhr.upload.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Sending({
			fd: event.loaded,
			du: event.total
		}))));
	});
	xhr.addEventListener('progress', function(event) {
		if (xhr.c) { return; }
		_Scheduler_rawSpawn(A2($elm$core$Platform$sendToSelf, router, _Utils_Tuple2(tracker, $elm$http$Http$Receiving({
			e4: event.loaded,
			du: event.lengthComputable ? $elm$core$Maybe$Just(event.total) : $elm$core$Maybe$Nothing
		}))));
	});
}

function _Url_percentEncode(string)
{
	return encodeURIComponent(string);
}

function _Url_percentDecode(string)
{
	try
	{
		return $elm$core$Maybe$Just(decodeURIComponent(string));
	}
	catch (e)
	{
		return $elm$core$Maybe$Nothing;
	}
}


var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});
var $elm$core$List$cons = _List_cons;
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $author$project$Main$DragEnd = {$: 34};
var $author$project$Main$DragMove = function (a) {
	return {$: 33, a: a};
};
var $elm$core$Basics$False = 1;
var $author$project$Keys$KanbanView = 1;
var $author$project$Main$Loading = {$: 0};
var $elm$core$Maybe$Nothing = {$: 1};
var $author$project$Main$Tick = function (a) {
	return {$: 15, a: a};
};
var $author$project$Main$ToastTick = function (a) {
	return {$: 52, a: a};
};
var $author$project$Main$TokenTick = function (a) {
	return {$: 53, a: a};
};
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$append = _Utils_append;
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\u000A    ',
		A2($elm$core$String$split, '\u000A', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\u000A\u000A(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\u0027' + (f + '\u0027]'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\u000A\u000A',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\u000A\u000A';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\u000A\u000A    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\u000A\u000A' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.o) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.q),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.q);
		} else {
			var treeLen = builder.o * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.s) : builder.s;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.o);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.q) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.q);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{s: nodeList, o: (len / $elm$core$Array$branchFactor) | 0, q: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = 0;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $author$project$Main$CtrlK = {$: 65};
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$fail = _Json_fail;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $elm$json$Json$Decode$string = _Json_decodeString;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $author$project$Main$ctrlK = A2(
	$elm$json$Json$Decode$andThen,
	function (_v0) {
		var k = _v0.a;
		var ctrl = _v0.b;
		return (ctrl && (k === 'k')) ? $elm$json$Json$Decode$succeed($author$project$Main$CtrlK) : $elm$json$Json$Decode$fail('not ctrl+k');
	},
	A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool)));
var $author$project$Settings$Settings = F5(
	function (toasts, desktop, desktopKinds, tokenLimit, poll) {
		return {b1: desktop, ea: desktopKinds, e2: poll, O: toasts, by: tokenLimit};
	});
var $elm$json$Json$Decode$decodeString = _Json_runOnString;
var $author$project$Settings$default = {
	b1: false,
	ea: _List_fromArray(
		['ring-done', 'blocked', 'plan', 'report']),
	e2: true,
	O: true,
	by: 0
};
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $elm$json$Json$Decode$list = _Json_decodeList;
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map5 = _Json_map5;
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$core$Result$withDefault = F2(
	function (def, result) {
		if (!result.$) {
			var a = result.a;
			return a;
		} else {
			return def;
		}
	});
var $author$project$Settings$decode = function (raw) {
	var field = F3(
		function (name, d, fallback) {
			return $elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, name, d),
						$elm$json$Json$Decode$succeed(fallback)
					]));
		});
	return A2(
		$elm$core$Result$withDefault,
		$author$project$Settings$default,
		function (d) {
			return A2($elm$json$Json$Decode$decodeString, d, raw);
		}(
			A6(
				$elm$json$Json$Decode$map5,
				$author$project$Settings$Settings,
				A3(field, 'toasts', $elm$json$Json$Decode$bool, $author$project$Settings$default.O),
				A3(field, 'desktop', $elm$json$Json$Decode$bool, $author$project$Settings$default.b1),
				A3(
					field,
					'desktopKinds',
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
					$author$project$Settings$default.ea),
				A3(
					field,
					'tokenLimit',
					A2(
						$elm$json$Json$Decode$map,
						$elm$core$Basics$max(0),
						$elm$json$Json$Decode$int),
					$author$project$Settings$default.by),
				A3(field, 'poll', $elm$json$Json$Decode$bool, $author$project$Settings$default.e2))));
};
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $author$project$Timeline$defaultZoom = 0;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {cU: fragment, cY: host, de: path, dg: port_, di: protocol, t: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$browser$Browser$element = _Browser_element;
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $author$project$Layout$empty = {cK: _List_Nil, b5: _List_Nil, c3: _List_Nil, c8: 0};
var $elm$time$Time$Every = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$State = F2(
	function (taggers, processes) {
		return {dh: processes, dE: taggers};
	});
var $elm$time$Time$init = $elm$core$Task$succeed(
	A2($elm$time$Time$State, $elm$core$Dict$empty, $elm$core$Dict$empty));
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$time$Time$addMySub = F2(
	function (_v0, state) {
		var interval = _v0.a;
		var tagger = _v0.b;
		var _v1 = A2($elm$core$Dict$get, interval, state);
		if (_v1.$ === 1) {
			return A3(
				$elm$core$Dict$insert,
				interval,
				_List_fromArray(
					[tagger]),
				state);
		} else {
			var taggers = _v1.a;
			return A3(
				$elm$core$Dict$insert,
				interval,
				A2($elm$core$List$cons, tagger, taggers),
				state);
		}
	});
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$time$Time$Name = function (a) {
	return {$: 0, a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$time$Time$setInterval = _Time_setInterval;
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$time$Time$spawnHelp = F3(
	function (router, intervals, processes) {
		if (!intervals.b) {
			return $elm$core$Task$succeed(processes);
		} else {
			var interval = intervals.a;
			var rest = intervals.b;
			var spawnTimer = $elm$core$Process$spawn(
				A2(
					$elm$time$Time$setInterval,
					interval,
					A2($elm$core$Platform$sendToSelf, router, interval)));
			var spawnRest = function (id) {
				return A3(
					$elm$time$Time$spawnHelp,
					router,
					rest,
					A3($elm$core$Dict$insert, interval, id, processes));
			};
			return A2($elm$core$Task$andThen, spawnRest, spawnTimer);
		}
	});
var $elm$time$Time$onEffects = F3(
	function (router, subs, _v0) {
		var processes = _v0.dh;
		var rightStep = F3(
			function (_v6, id, _v7) {
				var spawns = _v7.a;
				var existing = _v7.b;
				var kills = _v7.c;
				return _Utils_Tuple3(
					spawns,
					existing,
					A2(
						$elm$core$Task$andThen,
						function (_v5) {
							return kills;
						},
						$elm$core$Process$kill(id)));
			});
		var newTaggers = A3($elm$core$List$foldl, $elm$time$Time$addMySub, $elm$core$Dict$empty, subs);
		var leftStep = F3(
			function (interval, taggers, _v4) {
				var spawns = _v4.a;
				var existing = _v4.b;
				var kills = _v4.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, interval, spawns),
					existing,
					kills);
			});
		var bothStep = F4(
			function (interval, taggers, id, _v3) {
				var spawns = _v3.a;
				var existing = _v3.b;
				var kills = _v3.c;
				return _Utils_Tuple3(
					spawns,
					A3($elm$core$Dict$insert, interval, id, existing),
					kills);
			});
		var _v1 = A6(
			$elm$core$Dict$merge,
			leftStep,
			bothStep,
			rightStep,
			newTaggers,
			processes,
			_Utils_Tuple3(
				_List_Nil,
				$elm$core$Dict$empty,
				$elm$core$Task$succeed(0)));
		var spawnList = _v1.a;
		var existingDict = _v1.b;
		var killTask = _v1.c;
		return A2(
			$elm$core$Task$andThen,
			function (newProcesses) {
				return $elm$core$Task$succeed(
					A2($elm$time$Time$State, newTaggers, newProcesses));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$time$Time$spawnHelp, router, spawnList, existingDict);
				},
				killTask));
	});
var $elm$time$Time$Posix = $elm$core$Basics$identity;
var $elm$time$Time$millisToPosix = $elm$core$Basics$identity;
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$onSelfMsg = F3(
	function (router, interval, state) {
		var _v0 = A2($elm$core$Dict$get, interval, state.dE);
		if (_v0.$ === 1) {
			return $elm$core$Task$succeed(state);
		} else {
			var taggers = _v0.a;
			var tellTaggers = function (time) {
				return $elm$core$Task$sequence(
					A2(
						$elm$core$List$map,
						function (tagger) {
							return A2(
								$elm$core$Platform$sendToApp,
								router,
								tagger(time));
						},
						taggers));
			};
			return A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$succeed(state);
				},
				A2($elm$core$Task$andThen, tellTaggers, $elm$time$Time$now));
		}
	});
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$time$Time$subMap = F2(
	function (f, _v0) {
		var interval = _v0.a;
		var tagger = _v0.b;
		return A2(
			$elm$time$Time$Every,
			interval,
			A2($elm$core$Basics$composeL, f, tagger));
	});
_Platform_effectManagers['Time'] = _Platform_createManager($elm$time$Time$init, $elm$time$Time$onEffects, $elm$time$Time$onSelfMsg, 0, $elm$time$Time$subMap);
var $elm$time$Time$subscription = _Platform_leaf('Time');
var $elm$time$Time$every = F2(
	function (interval, tagger) {
		return $elm$time$Time$subscription(
			A2($elm$time$Time$Every, interval, tagger));
	});
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $author$project$Main$GotClock = F3(
	function (a, b, c) {
		return {$: 21, a: a, b: b, c: c};
	});
var $elm$time$Time$here = _Time_here(0);
var $elm$core$Basics$modBy = _Basics_modBy;
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0;
	return millis;
};
var $elm$time$Time$flooredDiv = F2(
	function (numerator, denominator) {
		return $elm$core$Basics$floor(numerator / denominator);
	});
var $elm$time$Time$toAdjustedMinutesHelp = F3(
	function (defaultOffset, posixMinutes, eras) {
		toAdjustedMinutesHelp:
		while (true) {
			if (!eras.b) {
				return posixMinutes + defaultOffset;
			} else {
				var era = eras.a;
				var olderEras = eras.b;
				if (_Utils_cmp(era.dx, posixMinutes) < 0) {
					return posixMinutes + era.aa;
				} else {
					var $temp$defaultOffset = defaultOffset,
						$temp$posixMinutes = posixMinutes,
						$temp$eras = olderEras;
					defaultOffset = $temp$defaultOffset;
					posixMinutes = $temp$posixMinutes;
					eras = $temp$eras;
					continue toAdjustedMinutesHelp;
				}
			}
		}
	});
var $elm$time$Time$toAdjustedMinutes = F2(
	function (_v0, time) {
		var defaultOffset = _v0.a;
		var eras = _v0.b;
		return A3(
			$elm$time$Time$toAdjustedMinutesHelp,
			defaultOffset,
			A2(
				$elm$time$Time$flooredDiv,
				$elm$time$Time$posixToMillis(time),
				60000),
			eras);
	});
var $elm$time$Time$toHour = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			24,
			A2(
				$elm$time$Time$flooredDiv,
				A2($elm$time$Time$toAdjustedMinutes, zone, time),
				60));
	});
var $elm$time$Time$toMinute = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			60,
			A2($elm$time$Time$toAdjustedMinutes, zone, time));
	});
var $author$project$Main$getClock = A2(
	$elm$core$Task$perform,
	function (c) {
		return A3($author$project$Main$GotClock, c.bf, c.aa, c.cc);
	},
	A3(
		$elm$core$Task$map2,
		F2(
			function (zone, now) {
				var utc = ($elm$time$Time$posixToMillis(now) / 60000) | 0;
				var off0 = ((A2($elm$time$Time$toHour, zone, now) * 60) + A2($elm$time$Time$toMinute, zone, now)) - A2($elm$core$Basics$modBy, 1440, utc);
				var off = (off0 > 720) ? (off0 - 1440) : ((_Utils_cmp(off0, -720) < 0) ? (off0 + 1440) : off0);
				return {bf: ((utc + off) / 1440) | 0, cc: utc + off, aa: off};
			}),
		$elm$time$Time$here,
		$elm$time$Time$now));
var $author$project$Main$GotRepos = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$BadStatus_ = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$http$Http$BadUrl_ = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$GoodStatus_ = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $elm$http$Http$NetworkError_ = {$: 2};
var $elm$http$Http$Receiving = function (a) {
	return {$: 1, a: a};
};
var $elm$http$Http$Sending = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$Timeout_ = {$: 1};
var $elm$core$Maybe$isJust = function (maybe) {
	if (!maybe.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Dict$getMin = function (dict) {
	getMin:
	while (true) {
		if ((dict.$ === -1) && (dict.d.$ === -1)) {
			var left = dict.d;
			var $temp$dict = left;
			dict = $temp$dict;
			continue getMin;
		} else {
			return dict;
		}
	}
};
var $elm$core$Dict$moveRedLeft = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.e.d.$ === -1) && (!dict.e.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var lLeft = _v1.d;
			var lRight = _v1.e;
			var _v2 = dict.e;
			var rClr = _v2.a;
			var rK = _v2.b;
			var rV = _v2.c;
			var rLeft = _v2.d;
			var _v3 = rLeft.a;
			var rlK = rLeft.b;
			var rlV = rLeft.c;
			var rlL = rLeft.d;
			var rlR = rLeft.e;
			var rRight = _v2.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				rlK,
				rlV,
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					rlL),
				A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rlR, rRight));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v4 = dict.d;
			var lClr = _v4.a;
			var lK = _v4.b;
			var lV = _v4.c;
			var lLeft = _v4.d;
			var lRight = _v4.e;
			var _v5 = dict.e;
			var rClr = _v5.a;
			var rK = _v5.b;
			var rV = _v5.c;
			var rLeft = _v5.d;
			var rRight = _v5.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$moveRedRight = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.d.d.$ === -1) && (!dict.d.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var _v2 = _v1.d;
			var _v3 = _v2.a;
			var llK = _v2.b;
			var llV = _v2.c;
			var llLeft = _v2.d;
			var llRight = _v2.e;
			var lRight = _v1.e;
			var _v4 = dict.e;
			var rClr = _v4.a;
			var rK = _v4.b;
			var rV = _v4.c;
			var rLeft = _v4.d;
			var rRight = _v4.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				lK,
				lV,
				A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					lRight,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight)));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v5 = dict.d;
			var lClr = _v5.a;
			var lK = _v5.b;
			var lV = _v5.c;
			var lLeft = _v5.d;
			var lRight = _v5.e;
			var _v6 = dict.e;
			var rClr = _v6.a;
			var rK = _v6.b;
			var rV = _v6.c;
			var rLeft = _v6.d;
			var rRight = _v6.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$removeHelpPrepEQGT = F7(
	function (targetKey, dict, color, key, value, left, right) {
		if ((left.$ === -1) && (!left.a)) {
			var _v1 = left.a;
			var lK = left.b;
			var lV = left.c;
			var lLeft = left.d;
			var lRight = left.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				lK,
				lV,
				lLeft,
				A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, lRight, right));
		} else {
			_v2$2:
			while (true) {
				if ((right.$ === -1) && (right.a === 1)) {
					if (right.d.$ === -1) {
						if (right.d.a === 1) {
							var _v3 = right.a;
							var _v4 = right.d;
							var _v5 = _v4.a;
							return $elm$core$Dict$moveRedRight(dict);
						} else {
							break _v2$2;
						}
					} else {
						var _v6 = right.a;
						var _v7 = right.d;
						return $elm$core$Dict$moveRedRight(dict);
					}
				} else {
					break _v2$2;
				}
			}
			return dict;
		}
	});
var $elm$core$Dict$removeMin = function (dict) {
	if ((dict.$ === -1) && (dict.d.$ === -1)) {
		var color = dict.a;
		var key = dict.b;
		var value = dict.c;
		var left = dict.d;
		var lColor = left.a;
		var lLeft = left.d;
		var right = dict.e;
		if (lColor === 1) {
			if ((lLeft.$ === -1) && (!lLeft.a)) {
				var _v3 = lLeft.a;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					key,
					value,
					$elm$core$Dict$removeMin(left),
					right);
			} else {
				var _v4 = $elm$core$Dict$moveRedLeft(dict);
				if (_v4.$ === -1) {
					var nColor = _v4.a;
					var nKey = _v4.b;
					var nValue = _v4.c;
					var nLeft = _v4.d;
					var nRight = _v4.e;
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						$elm$core$Dict$removeMin(nLeft),
						nRight);
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			}
		} else {
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				value,
				$elm$core$Dict$removeMin(left),
				right);
		}
	} else {
		return $elm$core$Dict$RBEmpty_elm_builtin;
	}
};
var $elm$core$Dict$removeHelp = F2(
	function (targetKey, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_cmp(targetKey, key) < 0) {
				if ((left.$ === -1) && (left.a === 1)) {
					var _v4 = left.a;
					var lLeft = left.d;
					if ((lLeft.$ === -1) && (!lLeft.a)) {
						var _v6 = lLeft.a;
						return A5(
							$elm$core$Dict$RBNode_elm_builtin,
							color,
							key,
							value,
							A2($elm$core$Dict$removeHelp, targetKey, left),
							right);
					} else {
						var _v7 = $elm$core$Dict$moveRedLeft(dict);
						if (_v7.$ === -1) {
							var nColor = _v7.a;
							var nKey = _v7.b;
							var nValue = _v7.c;
							var nLeft = _v7.d;
							var nRight = _v7.e;
							return A5(
								$elm$core$Dict$balance,
								nColor,
								nKey,
								nValue,
								A2($elm$core$Dict$removeHelp, targetKey, nLeft),
								nRight);
						} else {
							return $elm$core$Dict$RBEmpty_elm_builtin;
						}
					}
				} else {
					return A5(
						$elm$core$Dict$RBNode_elm_builtin,
						color,
						key,
						value,
						A2($elm$core$Dict$removeHelp, targetKey, left),
						right);
				}
			} else {
				return A2(
					$elm$core$Dict$removeHelpEQGT,
					targetKey,
					A7($elm$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right));
			}
		}
	});
var $elm$core$Dict$removeHelpEQGT = F2(
	function (targetKey, dict) {
		if (dict.$ === -1) {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_eq(targetKey, key)) {
				var _v1 = $elm$core$Dict$getMin(right);
				if (_v1.$ === -1) {
					var minKey = _v1.b;
					var minValue = _v1.c;
					return A5(
						$elm$core$Dict$balance,
						color,
						minKey,
						minValue,
						left,
						$elm$core$Dict$removeMin(right));
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			} else {
				return A5(
					$elm$core$Dict$balance,
					color,
					key,
					value,
					left,
					A2($elm$core$Dict$removeHelp, targetKey, right));
			}
		} else {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		}
	});
var $elm$core$Dict$remove = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$removeHelp, key, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$update = F3(
	function (targetKey, alter, dictionary) {
		var _v0 = alter(
			A2($elm$core$Dict$get, targetKey, dictionary));
		if (!_v0.$) {
			var value = _v0.a;
			return A3($elm$core$Dict$insert, targetKey, value, dictionary);
		} else {
			return A2($elm$core$Dict$remove, targetKey, dictionary);
		}
	});
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $elm$http$Http$expectStringResponse = F2(
	function (toMsg, toResult) {
		return A3(
			_Http_expect,
			'',
			$elm$core$Basics$identity,
			A2($elm$core$Basics$composeR, toResult, toMsg));
	});
var $elm$core$Result$mapError = F2(
	function (f, result) {
		if (!result.$) {
			var v = result.a;
			return $elm$core$Result$Ok(v);
		} else {
			var e = result.a;
			return $elm$core$Result$Err(
				f(e));
		}
	});
var $elm$http$Http$BadBody = function (a) {
	return {$: 4, a: a};
};
var $elm$http$Http$BadStatus = function (a) {
	return {$: 3, a: a};
};
var $elm$http$Http$BadUrl = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$NetworkError = {$: 2};
var $elm$http$Http$Timeout = {$: 1};
var $elm$http$Http$resolve = F2(
	function (toResult, response) {
		switch (response.$) {
			case 0:
				var url = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadUrl(url));
			case 1:
				return $elm$core$Result$Err($elm$http$Http$Timeout);
			case 2:
				return $elm$core$Result$Err($elm$http$Http$NetworkError);
			case 3:
				var metadata = response.a;
				return $elm$core$Result$Err(
					$elm$http$Http$BadStatus(metadata.fe));
			default:
				var body = response.b;
				return A2(
					$elm$core$Result$mapError,
					$elm$http$Http$BadBody,
					toResult(body));
		}
	});
var $elm$http$Http$expectJson = F2(
	function (toMsg, decoder) {
		return A2(
			$elm$http$Http$expectStringResponse,
			toMsg,
			$elm$http$Http$resolve(
				function (string) {
					return A2(
						$elm$core$Result$mapError,
						$elm$json$Json$Decode$errorToString,
						A2($elm$json$Json$Decode$decodeString, decoder, string));
				}));
	});
var $elm$http$Http$emptyBody = _Http_emptyBody;
var $elm$http$Http$Request = function (a) {
	return {$: 1, a: a};
};
var $elm$http$Http$State = F2(
	function (reqs, subs) {
		return {dm: reqs, dC: subs};
	});
var $elm$http$Http$init = $elm$core$Task$succeed(
	A2($elm$http$Http$State, $elm$core$Dict$empty, _List_Nil));
var $elm$http$Http$updateReqs = F3(
	function (router, cmds, reqs) {
		updateReqs:
		while (true) {
			if (!cmds.b) {
				return $elm$core$Task$succeed(reqs);
			} else {
				var cmd = cmds.a;
				var otherCmds = cmds.b;
				if (!cmd.$) {
					var tracker = cmd.a;
					var _v2 = A2($elm$core$Dict$get, tracker, reqs);
					if (_v2.$ === 1) {
						var $temp$router = router,
							$temp$cmds = otherCmds,
							$temp$reqs = reqs;
						router = $temp$router;
						cmds = $temp$cmds;
						reqs = $temp$reqs;
						continue updateReqs;
					} else {
						var pid = _v2.a;
						return A2(
							$elm$core$Task$andThen,
							function (_v3) {
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A2($elm$core$Dict$remove, tracker, reqs));
							},
							$elm$core$Process$kill(pid));
					}
				} else {
					var req = cmd.a;
					return A2(
						$elm$core$Task$andThen,
						function (pid) {
							var _v4 = req.fq;
							if (_v4.$ === 1) {
								return A3($elm$http$Http$updateReqs, router, otherCmds, reqs);
							} else {
								var tracker = _v4.a;
								return A3(
									$elm$http$Http$updateReqs,
									router,
									otherCmds,
									A3($elm$core$Dict$insert, tracker, pid, reqs));
							}
						},
						$elm$core$Process$spawn(
							A3(
								_Http_toTask,
								router,
								$elm$core$Platform$sendToApp(router),
								req)));
				}
			}
		}
	});
var $elm$http$Http$onEffects = F4(
	function (router, cmds, subs, state) {
		return A2(
			$elm$core$Task$andThen,
			function (reqs) {
				return $elm$core$Task$succeed(
					A2($elm$http$Http$State, reqs, subs));
			},
			A3($elm$http$Http$updateReqs, router, cmds, state.dm));
	});
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$http$Http$maybeSend = F4(
	function (router, desiredTracker, progress, _v0) {
		var actualTracker = _v0.a;
		var toMsg = _v0.b;
		return _Utils_eq(desiredTracker, actualTracker) ? $elm$core$Maybe$Just(
			A2(
				$elm$core$Platform$sendToApp,
				router,
				toMsg(progress))) : $elm$core$Maybe$Nothing;
	});
var $elm$http$Http$onSelfMsg = F3(
	function (router, _v0, state) {
		var tracker = _v0.a;
		var progress = _v0.b;
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$filterMap,
					A3($elm$http$Http$maybeSend, router, tracker, progress),
					state.dC)));
	});
var $elm$http$Http$Cancel = function (a) {
	return {$: 0, a: a};
};
var $elm$http$Http$cmdMap = F2(
	function (func, cmd) {
		if (!cmd.$) {
			var tracker = cmd.a;
			return $elm$http$Http$Cancel(tracker);
		} else {
			var r = cmd.a;
			return $elm$http$Http$Request(
				{
					dR: r.dR,
					a$: r.a$,
					j: A2(_Http_mapExpect, func, r.j),
					es: r.es,
					eI: r.eI,
					fk: r.fk,
					fq: r.fq,
					l: r.l
				});
		}
	});
var $elm$http$Http$MySub = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$http$Http$subMap = F2(
	function (func, _v0) {
		var tracker = _v0.a;
		var toMsg = _v0.b;
		return A2(
			$elm$http$Http$MySub,
			tracker,
			A2($elm$core$Basics$composeR, toMsg, func));
	});
_Platform_effectManagers['Http'] = _Platform_createManager($elm$http$Http$init, $elm$http$Http$onEffects, $elm$http$Http$onSelfMsg, $elm$http$Http$cmdMap, $elm$http$Http$subMap);
var $elm$http$Http$command = _Platform_leaf('Http');
var $elm$http$Http$subscription = _Platform_leaf('Http');
var $elm$http$Http$request = function (r) {
	return $elm$http$Http$command(
		$elm$http$Http$Request(
			{dR: false, a$: r.a$, j: r.j, es: r.es, eI: r.eI, fk: r.fk, fq: r.fq, l: r.l}));
};
var $elm$http$Http$get = function (r) {
	return $elm$http$Http$request(
		{a$: $elm$http$Http$emptyBody, j: r.j, es: _List_Nil, eI: 'GET', fk: $elm$core$Maybe$Nothing, fq: $elm$core$Maybe$Nothing, l: r.l});
};
var $author$project$Types$Repo = F3(
	function (name, dir, backend) {
		return {dU: backend, eb: dir, A: name};
	});
var $elm$json$Json$Decode$map3 = _Json_map3;
var $author$project$Types$repoDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Types$Repo,
	A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'dir', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'backend', $elm$json$Json$Decode$string));
var $author$project$Main$getRepos = $elm$http$Http$get(
	{
		j: A2(
			$elm$http$Http$expectJson,
			$author$project$Main$GotRepos,
			$elm$json$Json$Decode$list($author$project$Types$repoDecoder)),
		l: '/api/repos'
	});
var $author$project$Main$GotThemes = function (a) {
	return {$: 2, a: a};
};
var $author$project$Theme$Scheme = F4(
	function (name, system, variant, palette) {
		return {A: name, C: palette, fh: system, fv: variant};
	});
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$json$Json$Decode$keyValuePairs = _Json_decodeKeyValuePairs;
var $elm$json$Json$Decode$dict = function (decoder) {
	return A2(
		$elm$json$Json$Decode$map,
		$elm$core$Dict$fromList,
		$elm$json$Json$Decode$keyValuePairs(decoder));
};
var $elm$json$Json$Decode$map4 = _Json_map4;
var $author$project$Theme$decoder = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Theme$Scheme,
	A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'system', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'variant', $elm$json$Json$Decode$string),
	A2(
		$elm$json$Json$Decode$field,
		'palette',
		$elm$json$Json$Decode$dict($elm$json$Json$Decode$string)));
var $author$project$Main$getThemes = $elm$http$Http$get(
	{
		j: A2(
			$elm$http$Http$expectJson,
			$author$project$Main$GotThemes,
			$elm$json$Json$Decode$list($author$project$Theme$decoder)),
		l: '/api/themes'
	});
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Main$Key = function (a) {
	return {$: 14, a: a};
};
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $author$project$Main$keyDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (mk) {
		if (!mk.$) {
			var k = mk.a;
			return $elm$json$Json$Decode$succeed(
				$author$project$Main$Key(k));
		} else {
			return $elm$json$Json$Decode$fail('not a navigation key');
		}
	},
	A6(
		$elm$json$Json$Decode$map5,
		F5(
			function (k, c, a, m, tag) {
				return (c || (a || (m || ((tag === 'TEXTAREA') || (tag === 'INPUT'))))) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(k);
			}),
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
		A2($elm$json$Json$Decode$field, 'altKey', $elm$json$Json$Decode$bool),
		A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool),
		A2(
			$elm$json$Json$Decode$at,
			_List_fromArray(
				['target', 'tagName']),
			$elm$json$Json$Decode$string)));
var $elm$core$Result$map = F2(
	function (func, ra) {
		if (!ra.$) {
			var a = ra.a;
			return $elm$core$Result$Ok(
				func(a));
		} else {
			var e = ra.a;
			return $elm$core$Result$Err(e);
		}
	});
var $elm$core$Basics$neq = _Utils_notEqual;
var $elm$browser$Browser$Events$Document = 0;
var $elm$browser$Browser$Events$MySub = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $elm$browser$Browser$Events$State = F2(
	function (subs, pids) {
		return {df: pids, dC: subs};
	});
var $elm$browser$Browser$Events$init = $elm$core$Task$succeed(
	A2($elm$browser$Browser$Events$State, _List_Nil, $elm$core$Dict$empty));
var $elm$browser$Browser$Events$nodeToKey = function (node) {
	if (!node) {
		return 'd_';
	} else {
		return 'w_';
	}
};
var $elm$browser$Browser$Events$addKey = function (sub) {
	var node = sub.a;
	var name = sub.b;
	return _Utils_Tuple2(
		_Utils_ap(
			$elm$browser$Browser$Events$nodeToKey(node),
			name),
		sub);
};
var $elm$browser$Browser$Events$Event = F2(
	function (key, event) {
		return {ah: event, at: key};
	});
var $elm$browser$Browser$Events$spawn = F3(
	function (router, key, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var actualNode = function () {
			if (!node) {
				return _Browser_doc;
			} else {
				return _Browser_window;
			}
		}();
		return A2(
			$elm$core$Task$map,
			function (value) {
				return _Utils_Tuple2(key, value);
			},
			A3(
				_Browser_on,
				actualNode,
				name,
				function (event) {
					return A2(
						$elm$core$Platform$sendToSelf,
						router,
						A2($elm$browser$Browser$Events$Event, key, event));
				}));
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $elm$browser$Browser$Events$onEffects = F3(
	function (router, subs, state) {
		var stepRight = F3(
			function (key, sub, _v6) {
				var deads = _v6.a;
				var lives = _v6.b;
				var news = _v6.c;
				return _Utils_Tuple3(
					deads,
					lives,
					A2(
						$elm$core$List$cons,
						A3($elm$browser$Browser$Events$spawn, router, key, sub),
						news));
			});
		var stepLeft = F3(
			function (_v4, pid, _v5) {
				var deads = _v5.a;
				var lives = _v5.b;
				var news = _v5.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, pid, deads),
					lives,
					news);
			});
		var stepBoth = F4(
			function (key, pid, _v2, _v3) {
				var deads = _v3.a;
				var lives = _v3.b;
				var news = _v3.c;
				return _Utils_Tuple3(
					deads,
					A3($elm$core$Dict$insert, key, pid, lives),
					news);
			});
		var newSubs = A2($elm$core$List$map, $elm$browser$Browser$Events$addKey, subs);
		var _v0 = A6(
			$elm$core$Dict$merge,
			stepLeft,
			stepBoth,
			stepRight,
			state.df,
			$elm$core$Dict$fromList(newSubs),
			_Utils_Tuple3(_List_Nil, $elm$core$Dict$empty, _List_Nil));
		var deadPids = _v0.a;
		var livePids = _v0.b;
		var makeNewPids = _v0.c;
		return A2(
			$elm$core$Task$andThen,
			function (pids) {
				return $elm$core$Task$succeed(
					A2(
						$elm$browser$Browser$Events$State,
						newSubs,
						A2(
							$elm$core$Dict$union,
							livePids,
							$elm$core$Dict$fromList(pids))));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$sequence(makeNewPids);
				},
				$elm$core$Task$sequence(
					A2($elm$core$List$map, $elm$core$Process$kill, deadPids))));
	});
var $elm$browser$Browser$Events$onSelfMsg = F3(
	function (router, _v0, state) {
		var event = _v0.ah;
		var key = _v0.at;
		var toMessage = function (_v2) {
			var subKey = _v2.a;
			var _v3 = _v2.b;
			var node = _v3.a;
			var name = _v3.b;
			var decoder = _v3.c;
			return _Utils_eq(subKey, key) ? A2(_Browser_decodeEvent, decoder, event) : $elm$core$Maybe$Nothing;
		};
		var messages = A2($elm$core$List$filterMap, toMessage, state.dC);
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Platform$sendToApp(router),
					messages)));
	});
var $elm$browser$Browser$Events$subMap = F2(
	function (func, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var decoder = _v0.c;
		return A3(
			$elm$browser$Browser$Events$MySub,
			node,
			name,
			A2($elm$json$Json$Decode$map, func, decoder));
	});
_Platform_effectManagers['Browser.Events'] = _Platform_createManager($elm$browser$Browser$Events$init, $elm$browser$Browser$Events$onEffects, $elm$browser$Browser$Events$onSelfMsg, 0, $elm$browser$Browser$Events$subMap);
var $elm$browser$Browser$Events$subscription = _Platform_leaf('Browser.Events');
var $elm$browser$Browser$Events$on = F3(
	function (node, name, decoder) {
		return $elm$browser$Browser$Events$subscription(
			A3($elm$browser$Browser$Events$MySub, node, name, decoder));
	});
var $elm$browser$Browser$Events$onKeyDown = A2($elm$browser$Browser$Events$on, 0, 'keydown');
var $elm$browser$Browser$Events$onMouseMove = A2($elm$browser$Browser$Events$on, 0, 'mousemove');
var $elm$browser$Browser$Events$onMouseUp = A2($elm$browser$Browser$Events$on, 0, 'mouseup');
var $author$project$Keys$AddRepo = 5;
var $author$project$Keys$ChatView = 13;
var $author$project$Main$Failed = function (a) {
	return {$: 1, a: a};
};
var $author$project$Keys$GraphView = 2;
var $author$project$Keys$LanesView = 14;
var $author$project$Main$Mention = function (a) {
	return {$: 19, a: a};
};
var $author$project$Keys$NewBead = 0;
var $author$project$Main$NoOp = {$: 48};
var $author$project$Keys$OpenDetail = {$: 21};
var $author$project$Keys$OpenPalette = {$: 27};
var $author$project$Main$Pick = function (a) {
	return {$: 13, a: a};
};
var $author$project$Main$Ready = function (a) {
	return {$: 2, a: a};
};
var $author$project$Keys$RemoveRepo = 6;
var $author$project$Keys$RingsView = 12;
var $author$project$Keys$Show = function (a) {
	return {$: 17, a: a};
};
var $author$project$Keys$WaterfallView = 3;
var $elm$core$Basics$abs = function (n) {
	return (n < 0) ? (-n) : n;
};
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Notes$judge = F2(
	function (s, e) {
		return {
			b1: s.b1 && (e.ew && A2($elm$core$List$member, e.eB, s.ea)),
			fm: s.O && (e.cs !== 'web')
		};
	});
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$Main$notify = _Platform_outgoingPort(
	'notify',
	function ($) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'body',
					$elm$json$Json$Encode$string($.a$)),
					_Utils_Tuple2(
					'title',
					$elm$json$Json$Encode$string($.W))
				]));
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $author$project$Main$toastOf = F2(
	function (e, v) {
		return v.fm ? $elm$core$Maybe$Just(
			{aY: 0, ah: e}) : $elm$core$Maybe$Nothing;
	});
var $author$project$Main$absorb = F2(
	function (fresh, model) {
		var judged = A2(
			$elm$core$List$map,
			function (e) {
				return _Utils_Tuple2(
					e,
					A2($author$project$Notes$judge, model.G, e));
			},
			fresh);
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					a4: A2(
						$elm$core$List$take,
						300,
						_Utils_ap(
							$elm$core$List$reverse(fresh),
							model.a4)),
					O: A2(
						$elm$core$List$take,
						4,
						_Utils_ap(
							$elm$core$List$reverse(
								A2(
									$elm$core$List$filterMap,
									function (_v0) {
										var e = _v0.a;
										var v = _v0.b;
										return A2($author$project$Main$toastOf, e, v);
									},
									judged)),
							model.O)),
					aV: model.ak ? 0 : (model.aV + $elm$core$List$length(fresh))
				}),
			$elm$core$Platform$Cmd$batch(
				A2(
					$elm$core$List$filterMap,
					function (_v1) {
						var e = _v1.a;
						var v = _v1.b;
						return v.b1 ? $elm$core$Maybe$Just(
							$author$project$Main$notify(
								{a$: e.aR, W: e.eB + (' ' + (e.ch + (':' + e.bY)))})) : $elm$core$Maybe$Nothing;
					},
					judged)));
	});
var $author$project$Scroll$align = F5(
	function (place, pad, start, size, view) {
		return A2(
			$elm$core$Basics$max,
			0,
			function () {
				switch (place) {
					case 0:
						return start - pad;
					case 1:
						return (start + (size / 2)) - ((pad + view) / 2);
					default:
						return (start + size) - view;
				}
			}());
	});
var $elm$core$Task$onError = _Scheduler_onError;
var $elm$core$Task$attempt = F2(
	function (resultToMessage, task) {
		return $elm$core$Task$command(
			A2(
				$elm$core$Task$onError,
				A2(
					$elm$core$Basics$composeL,
					A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
					$elm$core$Result$Err),
				A2(
					$elm$core$Task$andThen,
					A2(
						$elm$core$Basics$composeL,
						A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
						$elm$core$Result$Ok),
					task)));
	});
var $elm$browser$Browser$Dom$getElement = _Browser_getElement;
var $elm$browser$Browser$Dom$getViewportOf = _Browser_getViewportOf;
var $elm$core$Task$map3 = F4(
	function (func, taskA, taskB, taskC) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return A2(
							$elm$core$Task$andThen,
							function (c) {
								return $elm$core$Task$succeed(
									A3(func, a, b, c));
							},
							taskC);
					},
					taskB);
			},
			taskA);
	});
var $elm$browser$Browser$Dom$setViewportOf = _Browser_setViewportOf;
var $author$project$Main$alignSelection = F2(
	function (which, place) {
		var _v0 = function () {
			if (which === 3) {
				return _Utils_Tuple2('wf', 46);
			} else {
				return _Utils_Tuple2('main', 0);
			}
		}();
		var container = _v0.a;
		var pad = _v0.b;
		return A2(
			$elm$core$Task$attempt,
			function (_v3) {
				return $author$project$Main$NoOp;
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					var v = _v2.a;
					var box = _v2.b;
					var el = _v2.c;
					return A3(
						$elm$browser$Browser$Dom$setViewportOf,
						container,
						v.x.aC,
						A5($author$project$Scroll$align, place, pad, (el.ag.af - box.ag.af) + v.x.af, el.ag.bm, v.x.bm));
				},
				A4(
					$elm$core$Task$map3,
					F3(
						function (v, box, el) {
							return _Utils_Tuple3(v, box, el);
						}),
					$elm$browser$Browser$Dom$getViewportOf(container),
					$elm$browser$Browser$Dom$getElement(container),
					$elm$browser$Browser$Dom$getElement('sel'))));
	});
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Basics$min = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) < 0) ? x : y;
	});
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Timeline$zooms = _List_fromArray(
	[
		{cE: 1440, A: 'day'},
		{cE: 360, A: '6 hours'},
		{cE: 60, A: 'hour'},
		{cE: 15, A: '15 min'},
		{cE: 5, A: '5 min'}
	]);
var $author$project$Timeline$zoomAt = function (i) {
	return A2(
		$elm$core$Maybe$withDefault,
		{cE: 1440, A: 'day'},
		$elm$core$List$head(
			A2(
				$elm$core$List$drop,
				A2(
					$elm$core$Basics$max,
					0,
					A2(
						$elm$core$Basics$min,
						$elm$core$List$length($author$project$Timeline$zooms) - 1,
						i)),
				$author$project$Timeline$zooms)));
};
var $author$project$Main$cellMinutes = function (model) {
	return $author$project$Timeline$zoomAt(model.aD).cE;
};
var $author$project$Main$cellW = 40;
var $author$project$Main$clampInt = F3(
	function (lo, hi, n) {
		return A2(
			$elm$core$Basics$max,
			lo,
			A2($elm$core$Basics$min, hi, n));
	});
var $author$project$Main$clockOf = function (model) {
	return {cc: model.K, aa: model.aa};
};
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$core$Basics$not = _Basics_not;
var $elm$core$String$trim = _String_trim;
var $author$project$Main$linkRef = function (raw) {
	var s = $elm$core$String$trim(raw);
	return (A2($elm$core$String$contains, ':', s) && (!A2($elm$core$String$startsWith, 'external:', s))) ? ('external:' + s) : s;
};
var $author$project$Main$composeFields = function (c) {
	var _v0 = c.eB;
	switch (_v0) {
		case 0:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('create')),
					_Utils_Tuple2(
					'title',
					$elm$json$Json$Encode$string(c.aR)),
					_Utils_Tuple2(
					'kind',
					$elm$json$Json$Encode$string('task')),
					_Utils_Tuple2(
					'priority',
					$elm$json$Json$Encode$int(2))
				]);
		case 3:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('setTitle')),
					_Utils_Tuple2(
					'id',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'title',
					$elm$json$Json$Encode$string(c.aR))
				]);
		case 7:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('addDep')),
					_Utils_Tuple2(
					'from',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'on',
					$elm$json$Json$Encode$string(
						$elm$core$String$trim(c.aR))),
					_Utils_Tuple2(
					'type',
					$elm$json$Json$Encode$string('parent-child'))
				]);
		case 8:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('removeDep')),
					_Utils_Tuple2(
					'from',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'on',
					$elm$json$Json$Encode$string(
						$elm$core$String$trim(c.aR)))
				]);
		case 4:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('addDep')),
					_Utils_Tuple2(
					'from',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'on',
					$elm$json$Json$Encode$string(
						$author$project$Main$linkRef(c.aR))),
					_Utils_Tuple2(
					'type',
					$elm$json$Json$Encode$string('blocks'))
				]);
		case 9:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('addLabel')),
					_Utils_Tuple2(
					'id',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'label',
					$elm$json$Json$Encode$string(
						$elm$core$String$trim(c.aR)))
				]);
		case 10:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('removeLabel')),
					_Utils_Tuple2(
					'id',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'label',
					$elm$json$Json$Encode$string(
						$elm$core$String$trim(c.aR)))
				]);
		default:
			return _List_fromArray(
				[
					_Utils_Tuple2(
					'op',
					$elm$json$Json$Encode$string('addComment')),
					_Utils_Tuple2(
					'id',
					$elm$json$Json$Encode$string(c.f)),
					_Utils_Tuple2(
					'text',
					$elm$json$Json$Encode$string(c.aR))
				]);
	}
};
var $elm$core$Basics$ge = _Utils_ge;
var $author$project$Notes$crossed = F3(
	function (limit, before, now) {
		if (!before.$) {
			var b = before.a;
			return (limit > 0) && ((_Utils_cmp(b, limit) < 0) && (_Utils_cmp(now, limit) > -1));
		} else {
			return false;
		}
	});
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$Theme$defaultIndex = function (schemes) {
	return A2(
		$elm$core$Maybe$withDefault,
		0,
		A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var s = _v0.b;
						return (s.fh === 'base16') && (s.A === 'Catppuccin Macchiato');
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, schemes)))));
};
var $author$project$Main$RepoRemoved = F2(
	function (a, b) {
		return {$: 12, a: a, b: b};
	});
var $elm$http$Http$expectBytesResponse = F2(
	function (toMsg, toResult) {
		return A3(
			_Http_expect,
			'arraybuffer',
			_Http_toDataView,
			A2($elm$core$Basics$composeR, toResult, toMsg));
	});
var $elm$http$Http$expectWhatever = function (toMsg) {
	return A2(
		$elm$http$Http$expectBytesResponse,
		toMsg,
		$elm$http$Http$resolve(
			function (_v0) {
				return $elm$core$Result$Ok(0);
			}));
};
var $elm$url$Url$percentEncode = _Url_percentEncode;
var $author$project$Main$deleteRepo = function (name) {
	return $elm$http$Http$request(
		{
			a$: $elm$http$Http$emptyBody,
			j: $elm$http$Http$expectWhatever(
				$author$project$Main$RepoRemoved(name)),
			es: _List_Nil,
			eI: 'DELETE',
			fk: $elm$core$Maybe$Nothing,
			fq: $elm$core$Maybe$Nothing,
			l: '/api/repos/' + $elm$url$Url$percentEncode(name)
		});
};
var $author$project$Main$deliveryNote = function (ds) {
	return $elm$core$List$isEmpty(ds) ? 'saved' : ('saved; ' + A2(
		$elm$core$String$join,
		', ',
		A2(
			$elm$core$List$map,
			function (d) {
				return d.b$ ? ('@' + (d.A + ' got it')) : ('@' + (d.A + (': ' + d.ef)));
			},
			ds)));
};
var $author$project$Nav$firstOf = F2(
	function (i, secs) {
		return A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.bo;
			},
			A2(
				$elm$core$Maybe$andThen,
				$elm$core$List$head,
				$elm$core$List$head(
					A2($elm$core$List$drop, i, secs))));
	});
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $author$project$Nav$sectionOf = F2(
	function (id, secs) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					$elm$core$Tuple$second,
					A2(
						$elm$core$List$indexedMap,
						F2(
							function (i, s) {
								return _Utils_Tuple2(
									i,
									A2(
										$elm$core$List$any,
										function (b) {
											return _Utils_eq(b.bo, id);
										},
										s));
							}),
						secs))));
	});
var $author$project$Nav$edge = F3(
	function (dir, sel, secs) {
		var _v0 = A2(
			$elm$core$Maybe$andThen,
			function (i) {
				return $elm$core$List$head(
					A2($elm$core$List$drop, i, secs));
			},
			A2(
				$elm$core$Maybe$andThen,
				function (id) {
					return A2($author$project$Nav$sectionOf, id, secs);
				},
				sel));
		if (_v0.$ === 1) {
			return A2($author$project$Nav$firstOf, 0, secs);
		} else {
			var s = _v0.a;
			return A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.bo;
				},
				(dir < 0) ? $elm$core$List$head(s) : $elm$core$List$head(
					$elm$core$List$reverse(s)));
		}
	});
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Main$OpDone = function (a) {
	return {$: 10, a: a};
};
var $author$project$Main$expectApi = F2(
	function (toMsg, decoder) {
		return A2(
			$elm$http$Http$expectStringResponse,
			toMsg,
			function (response) {
				switch (response.$) {
					case 4:
						var body = response.b;
						return A2(
							$elm$core$Result$mapError,
							$elm$json$Json$Decode$errorToString,
							A2($elm$json$Json$Decode$decodeString, decoder, body));
					case 3:
						var body = response.b;
						return $elm$core$Result$Err(
							A2(
								$elm$core$Result$withDefault,
								body,
								A2(
									$elm$json$Json$Decode$decodeString,
									A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string),
									body)));
					case 0:
						var u = response.a;
						return $elm$core$Result$Err('bad url ' + u);
					case 1:
						return $elm$core$Result$Err('timeout');
					default:
						return $elm$core$Result$Err('network error');
				}
			});
	});
var $author$project$Main$OpResult = F2(
	function (id, delivered) {
		return {b$: delivered, bo: id};
	});
var $author$project$Types$Delivery = F3(
	function (name, delivered, error) {
		return {b$: delivered, ef: error, A: name};
	});
var $author$project$Types$deliveryDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Types$Delivery,
	A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'delivered', $elm$json$Json$Decode$bool),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])));
var $author$project$Main$opResultDecoder = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Main$OpResult,
	A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
	A2(
		$elm$json$Json$Decode$field,
		'delivered',
		$elm$json$Json$Decode$list($author$project$Types$deliveryDecoder)));
var $author$project$Main$expectOp = A2($author$project$Main$expectApi, $author$project$Main$OpDone, $author$project$Main$opResultDecoder);
var $elm$http$Http$jsonBody = function (value) {
	return A2(
		_Http_pair,
		'application/json',
		A2($elm$json$Json$Encode$encode, 0, value));
};
var $elm$http$Http$post = function (r) {
	return $elm$http$Http$request(
		{a$: r.a$, j: r.j, es: _List_Nil, eI: 'POST', fk: $elm$core$Maybe$Nothing, fq: $elm$core$Maybe$Nothing, l: r.l});
};
var $author$project$Main$repoUrl = F2(
	function (name, rest) {
		return '/api/repos/' + (name + rest);
	});
var $author$project$Main$postOp = F2(
	function (repo, fields) {
		return $elm$http$Http$post(
			{
				a$: $elm$http$Http$jsonBody(
					$elm$json$Json$Encode$object(fields)),
				j: $author$project$Main$expectOp,
				l: A2($author$project$Main$repoUrl, repo, '/ops')
			});
	});
var $author$project$Main$graphOr = F4(
	function (inGraph, other, model, bs) {
		return (model.b === 2) ? inGraph(model.aq) : other(bs);
	});
var $elm$core$Dict$values = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, valueList) {
				return A2($elm$core$List$cons, value, valueList);
			}),
		_List_Nil,
		dict);
};
var $author$project$Layout$columns = function (ns) {
	return $elm$core$Dict$values(
		A3(
			$elm$core$List$foldr,
			F2(
				function (n, d) {
					return A3(
						$elm$core$Dict$update,
						n.b7,
						function (l) {
							return $elm$core$Maybe$Just(
								A2(
									$elm$core$List$cons,
									n,
									A2($elm$core$Maybe$withDefault, _List_Nil, l)));
						},
						d);
				}),
			$elm$core$Dict$empty,
			ns));
};
var $elm$core$List$append = F2(
	function (xs, ys) {
		if (!ys.b) {
			return xs;
		} else {
			return A3($elm$core$List$foldr, $elm$core$List$cons, ys, xs);
		}
	});
var $elm$core$List$concat = function (lists) {
	return A3($elm$core$List$foldr, $elm$core$List$append, _List_Nil, lists);
};
var $elm$core$List$concatMap = F2(
	function (f, list) {
		return $elm$core$List$concat(
			A2($elm$core$List$map, f, list));
	});
var $author$project$Layout$nodes = F2(
	function (beads, g) {
		var byId = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b);
				},
				beads));
		return A2(
			$elm$core$List$concatMap,
			$elm$core$List$indexedMap(
				F2(
					function (i, n) {
						return _Utils_update(
							n,
							{cj: i});
					})),
			$author$project$Layout$columns(
				A2(
					$elm$core$List$filterMap,
					function (x) {
						return A2(
							$elm$core$Maybe$map,
							function (b) {
								return {bY: b, bK: x.bK, b7: x.dz, cj: 0};
							},
							A2($elm$core$Dict$get, x.bo, byId));
					},
					g.b5)));
	});
var $author$project$Agile$boardName = function (view) {
	switch (view) {
		case 1:
			return $elm$core$Maybe$Just('kanban');
		case 6:
			return $elm$core$Maybe$Just('roadmap');
		case 7:
			return $elm$core$Maybe$Just('waves');
		case 9:
			return $elm$core$Maybe$Just('matrix');
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$List$sortBy = _List_sortBy;
var $author$project$Agile$byPrio = $elm$core$List$sortBy(
	function (b) {
		return _Utils_Tuple2(b.e3, b.bo);
	});
var $author$project$Agile$isEpic = function (b) {
	return b.eB === 'epic';
};
var $author$project$Agile$epicGroups = function (beads) {
	var loose = $author$project$Agile$byPrio(
		A2(
			$elm$core$List$filter,
			function (b) {
				return (!$author$project$Agile$isEpic(b)) && $elm$core$List$isEmpty(b.cQ);
			},
			beads));
	var epics = $author$project$Agile$byPrio(
		A2($elm$core$List$filter, $author$project$Agile$isEpic, beads));
	var childrenOf = function (e) {
		return $author$project$Agile$byPrio(
			A2(
				$elm$core$List$filter,
				function (b) {
					return (!$author$project$Agile$isEpic(b)) && A2(
						$elm$core$List$any,
						function (r) {
							return _Utils_eq(r.bo, e.bo);
						},
						b.cQ);
				},
				beads));
	};
	return _Utils_ap(
		A2(
			$elm$core$List$map,
			function (e) {
				return {
					a0: childrenOf(e),
					bI: $elm$core$Maybe$Just(e)
				};
			},
			epics),
		$elm$core$List$isEmpty(loose) ? _List_Nil : _List_fromArray(
			[
				{a0: loose, bI: $elm$core$Maybe$Nothing}
			]));
};
var $author$project$Types$Closed = {$: 5};
var $author$project$Agile$progress = function (bs) {
	return _Utils_Tuple2(
		$elm$core$List$length(
			A2(
				$elm$core$List$filter,
				function (b) {
					return _Utils_eq(b.cn, $author$project$Types$Closed);
				},
				bs)),
		$elm$core$List$length(bs));
};
var $author$project$Agile$storyCols = function (beads) {
	return A2(
		$elm$core$List$map,
		function (g) {
			var _v0 = $author$project$Agile$progress(g.a0);
			var done = _v0.a;
			var total = _v0.b;
			var _v1 = g.bI;
			if (!_v1.$) {
				var e = _v1.a;
				return {
					aE: 'epic',
					bD: A2($elm$core$List$cons, e, g.a0),
					ai: $elm$core$Maybe$Nothing,
					aL: $elm$core$String$fromInt(done) + ('/' + ($elm$core$String$fromInt(total) + ' done')),
					W: e.W
				};
			} else {
				return {
					aE: 'other',
					bD: g.a0,
					ai: $elm$core$Maybe$Nothing,
					aL: $elm$core$String$fromInt(total) + ' stories',
					W: 'No epic'
				};
			}
		},
		$author$project$Agile$epicGroups(beads));
};
var $author$project$Agile$toCol = F2(
	function (byId, l) {
		return {
			aE: l.aE,
			bD: A2(
				$elm$core$List$filterMap,
				function (i) {
					return A2($elm$core$Dict$get, i, byId);
				},
				l.bp),
			ai: l.ai,
			aL: l.aL,
			W: l.W
		};
	});
var $author$project$Agile$columnsFor = F3(
	function (boards, view, beads) {
		var _v0 = _Utils_Tuple2(
			view,
			$author$project$Agile$boardName(view));
		switch (_v0.a) {
			case 5:
				var _v1 = _v0.a;
				return $elm$core$Maybe$Just(
					$author$project$Agile$storyCols(beads));
			case 9:
				var _v2 = _v0.a;
				return $elm$core$Maybe$Nothing;
			default:
				if (!_v0.b.$) {
					var name = _v0.b.a;
					return $elm$core$Maybe$Just(
						A2(
							$elm$core$List$map,
							$author$project$Agile$toCol(
								$elm$core$Dict$fromList(
									A2(
										$elm$core$List$map,
										function (b) {
											return _Utils_Tuple2(b.bo, b);
										},
										beads))),
							A2(
								$elm$core$Maybe$withDefault,
								_List_Nil,
								A2($elm$core$Dict$get, name, boards))));
				} else {
					return $elm$core$Maybe$Nothing;
				}
		}
	});
var $author$project$Agile$matrixRows = F2(
	function (boards, beads) {
		var byId = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b);
				},
				beads));
		return A2(
			$elm$core$List$map,
			function (r) {
				return _Utils_Tuple2(
					r.W,
					A2(
						$elm$core$List$map,
						function (c) {
							return A2(
								$author$project$Agile$toCol,
								byId,
								{aE: '', b_: _List_Nil, bp: c.bp, ai: c.ai, aL: '', W: c.W});
						},
						r.b_));
			},
			A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2($elm$core$Dict$get, 'matrix', boards)));
	});
var $author$project$Board$rank = function (s) {
	switch (s.$) {
		case 4:
			return 0;
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		case 3:
			return 4;
		case 7:
			return 5;
		case 5:
			return 6;
		case 6:
			return 7;
		default:
			return 8;
	}
};
var $author$project$Board$ordered = $elm$core$List$sortBy(
	function (b) {
		return _Utils_Tuple3(
			$author$project$Board$rank(b.cn),
			b.e3,
			b.bo);
	});
var $elm$core$List$singleton = function (value) {
	return _List_fromArray(
		[value]);
};
var $author$project$Timeline$duration = function (b) {
	return (b.eg > 0) ? b.eg : 1440;
};
var $author$project$Timeline$endOf = F2(
	function (offset, b) {
		return A2(
			$elm$core$Maybe$map,
			function (ms) {
				return ((ms / 60000) | 0) + offset;
			},
			b.ee);
	});
var $author$project$Timeline$spans = F2(
	function (c, beads) {
		return A2(
			$elm$core$List$sortBy,
			function (s) {
				return s.bR ? _Utils_Tuple3(0, s.dx, s.bY.bo) : _Utils_Tuple3(1, 0, s.bY.bo);
			},
			A2(
				$elm$core$List$map,
				function (b) {
					var _v0 = A2($author$project$Timeline$endOf, c.aa, b);
					if (!_v0.$) {
						var e = _v0.a;
						return {
							bY: b,
							X: e,
							bR: true,
							dx: e - $author$project$Timeline$duration(b)
						};
					} else {
						return {bY: b, X: c.cc, bR: false, dx: c.cc};
					}
				},
				beads));
	});
var $author$project$Nav$order = F3(
	function (boards, view, beads) {
		var _v0 = _Utils_Tuple2(
			view,
			A3($author$project$Agile$columnsFor, boards, view, beads));
		_v0$1:
		while (true) {
			switch (_v0.a) {
				case 3:
					var _v1 = _v0.a;
					return A2(
						$elm$core$List$map,
						function ($) {
							return $.bY;
						},
						A2(
							$author$project$Timeline$spans,
							{cc: 0, aa: 0},
							beads));
				case 4:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v2 = _v0.a;
						return A2(
							$elm$core$List$concatMap,
							function (g) {
								return function (e) {
									return _Utils_ap(e, g.a0);
								}(
									A2(
										$elm$core$Maybe$withDefault,
										_List_Nil,
										A2($elm$core$Maybe$map, $elm$core$List$singleton, g.bI)));
							},
							$author$project$Agile$epicGroups(beads));
					}
				case 9:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v3 = _v0.a;
						return A2(
							$elm$core$List$concatMap,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Tuple$second,
								$elm$core$List$concatMap(
									function ($) {
										return $.bD;
									})),
							A2($author$project$Agile$matrixRows, boards, beads));
					}
				case 10:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v4 = _v0.a;
						return _List_Nil;
					}
				case 11:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v5 = _v0.a;
						return _List_Nil;
					}
				case 13:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v6 = _v0.a;
						return _List_Nil;
					}
				case 14:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v7 = _v0.a;
						return _List_Nil;
					}
				case 8:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						var _v8 = _v0.a;
						return _List_Nil;
					}
				default:
					if (!_v0.b.$) {
						break _v0$1;
					} else {
						return $author$project$Board$ordered(beads);
					}
			}
		}
		var cols = _v0.b.a;
		return A2(
			$elm$core$List$concatMap,
			function ($) {
				return $.bD;
			},
			cols);
	});
var $author$project$Main$visible = function (model) {
	var _v0 = model.bD;
	if (_v0.$ === 2) {
		var bs = _v0.a;
		return A4(
			$author$project$Main$graphOr,
			A2(
				$elm$core$Basics$composeL,
				$elm$core$List$map(
					function ($) {
						return $.bY;
					}),
				$author$project$Layout$nodes(bs)),
			A2($author$project$Nav$order, model.D, model.b),
			model,
			bs);
	} else {
		return _List_Nil;
	}
};
var $author$project$Main$selected = function (model) {
	var vs = $author$project$Main$visible(model);
	var _v0 = A2(
		$elm$core$Maybe$andThen,
		function (id) {
			return $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (b) {
						return _Utils_eq(b.bo, id);
					},
					vs));
		},
		model.F);
	if (!_v0.$) {
		var b = _v0.a;
		return $elm$core$Maybe$Just(b);
	} else {
		return $elm$core$List$head(vs);
	}
};
var $author$project$Main$target = function (model) {
	var _v0 = model.v;
	if (!_v0.$) {
		var d = _v0.a;
		var _v1 = d.bY;
		if (_v1.$ === 2) {
			var b = _v1.a;
			return $elm$core$Maybe$Just(b);
		} else {
			return $author$project$Main$selected(model);
		}
	} else {
		return $author$project$Main$selected(model);
	}
};
var $author$project$Main$edit = F2(
	function (model, fields) {
		var _v0 = _Utils_Tuple2(
			$author$project$Main$target(model),
			model.c);
		if ((!_v0.a.$) && (!_v0.b.$)) {
			var b = _v0.a.a;
			var repo = _v0.b.a;
			return _Utils_Tuple2(
				model,
				A2(
					$author$project$Main$postOp,
					repo,
					fields(b)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $elm$core$String$endsWith = _String_endsWith;
var $elm$browser$Browser$Dom$focus = _Browser_call('focus');
var $author$project$Main$focusComposer = A2(
	$elm$core$Task$attempt,
	function (_v0) {
		return $author$project$Main$NoOp;
	},
	$elm$browser$Browser$Dom$focus('composer'));
var $author$project$Main$focusFinder = A2(
	$elm$core$Task$attempt,
	function (_v0) {
		return $author$project$Main$NoOp;
	},
	$elm$browser$Browser$Dom$focus('finder'));
var $author$project$Timeline$floorTo = F2(
	function (cell, m) {
		return cell * $elm$core$Basics$floor(m / cell);
	});
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$List$minimum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$min, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Timeline$window = F4(
	function (cell, focus, c, ss) {
		var last = A2(
			$elm$core$Maybe$withDefault,
			c.cc,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$cons,
					c.cc,
					A2(
						$elm$core$List$map,
						function ($) {
							return $.X;
						},
						ss))));
		var to = A2($author$project$Timeline$floorTo, cell, last + (24 * cell));
		var first = A2(
			$elm$core$Maybe$withDefault,
			c.cc,
			$elm$core$List$minimum(
				A2(
					$elm$core$List$cons,
					c.cc,
					A2(
						$elm$core$List$map,
						function ($) {
							return $.dx;
						},
						ss))));
		var from = A2($author$project$Timeline$floorTo, cell, first - (8 * cell));
		var cells = (((to - from) / cell) | 0) + 1;
		if (cells <= 700) {
			return _Utils_Tuple2(
				from,
				from + ((A2($elm$core$Basics$max, 48, cells) - 1) * cell));
		} else {
			var f = A2($author$project$Timeline$floorTo, cell, focus) - (150 * cell);
			return _Utils_Tuple2(f, f + (699 * cell));
		}
	});
var $author$project$Main$focusScroll = function (model) {
	var _v0 = model.bD;
	if (_v0.$ === 2) {
		var bs = _v0.a;
		var focus = A2($elm$core$Maybe$withDefault, model.K, model.bk);
		var cell = $author$project$Main$cellMinutes(model);
		var _v1 = A4(
			$author$project$Timeline$window,
			cell,
			focus,
			$author$project$Main$clockOf(model),
			A2(
				$author$project$Timeline$spans,
				$author$project$Main$clockOf(model),
				bs));
		var from = _v1.a;
		var x = (260 + ((((focus - from) * $author$project$Main$cellW) / cell) | 0)) - 320;
		return A2(
			$elm$core$Task$attempt,
			function (_v2) {
				return $author$project$Main$NoOp;
			},
			A2(
				$elm$core$Task$andThen,
				function (v) {
					return A3(
						$elm$browser$Browser$Dom$setViewportOf,
						'wf',
						A2($elm$core$Basics$max, 0, x),
						v.x.af);
				},
				$elm$browser$Browser$Dom$getViewportOf('wf')));
	} else {
		return $elm$core$Platform$Cmd$none;
	}
};
var $author$project$Main$focusThemePicker = A2(
	$elm$core$Task$attempt,
	function (_v0) {
		return $author$project$Main$NoOp;
	},
	$elm$browser$Browser$Dom$focus('theme-picker'));
var $author$project$Main$GotAudit = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Rings$Problem = F3(
	function (kind, beads, text) {
		return {bD: beads, eB: kind, aR: text};
	});
var $author$project$Rings$problemDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Rings$Problem,
	A2($elm$json$Json$Decode$field, 'kind', $elm$json$Json$Decode$string),
	A2(
		$elm$json$Json$Decode$field,
		'beads',
		$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
	A2($elm$json$Json$Decode$field, 'text', $elm$json$Json$Decode$string));
var $author$project$Main$getAudit = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotAudit(name),
				$elm$json$Json$Decode$list($author$project$Rings$problemDecoder)),
			l: A2($author$project$Main$repoUrl, name, '/audit')
		});
};
var $author$project$Main$GotBead = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Types$Bead = function (id) {
	return function (title) {
		return function (description) {
			return function (status) {
				return function (kind) {
					return function (priority) {
						return function (assignee) {
							return function (owner) {
								return function (labels) {
									return function (depCount) {
										return function (dependentCount) {
											return function (frees) {
												return function (deps) {
													return function (due) {
														return function (estDays) {
															return function (dueMs) {
																return function (estMin) {
																	return function (epics) {
																		return function (createdMs) {
																			return function (updatedMs) {
																				return function (closedMs) {
																					return function (closeReason) {
																						return function (run) {
																							return function (runs) {
																								return {a_: assignee, cG: closeReason, d0: closedMs, d4: createdMs, d8: depCount, d9: dependentCount, cN: deps, cO: description, bh: due, ee: dueMs, cQ: epics, cR: estDays, eg: estMin, bK: frees, bo: id, eB: kind, c0: labels, eZ: owner, e3: priority, fb: run, fc: runs, cn: status, W: title, ft: updatedMs};
																							};
																						};
																					};
																				};
																			};
																		};
																	};
																};
															};
														};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Types$andMap = $elm$json$Json$Decode$map2($elm$core$Basics$apR);
var $author$project$Types$Dep = F2(
	function (on, kind) {
		return {eB: kind, eV: on};
	});
var $author$project$Types$depDecoder = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Types$Dep,
	A2($elm$json$Json$Decode$field, 'on', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'type', $elm$json$Json$Decode$string));
var $author$project$Types$EpicRef = F2(
	function (id, title) {
		return {bo: id, W: title};
	});
var $author$project$Types$epicRefDecoder = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Types$EpicRef,
	A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string));
var $elm$json$Json$Decode$null = _Json_decodeNull;
var $elm$json$Json$Decode$nullable = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				$elm$json$Json$Decode$null($elm$core$Maybe$Nothing),
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder)
			]));
};
var $author$project$Types$RunSpan = F3(
	function (startMs, ms, model) {
		return {c2: model, eM: ms, dy: startMs};
	});
var $author$project$Types$str = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			]));
};
var $author$project$Types$runSpanDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Types$RunSpan,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'startMs', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'durationMs', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$author$project$Types$str('model'));
var $author$project$Types$RunTag = F3(
	function (agent, model, effort) {
		return {dQ: agent, b2: effort, c2: model};
	});
var $author$project$Types$runTagDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Types$RunTag,
	$author$project$Types$str('agent'),
	$author$project$Types$str('model'),
	$author$project$Types$str('effort'));
var $author$project$Types$Blocked = {$: 2};
var $author$project$Types$Deferred = {$: 3};
var $author$project$Types$Draft = {$: 4};
var $author$project$Types$InProgress = {$: 1};
var $author$project$Types$Open = {$: 0};
var $author$project$Types$Other = function (a) {
	return {$: 8, a: a};
};
var $author$project$Types$Pinned = {$: 7};
var $author$project$Types$Tombstone = {$: 6};
var $author$project$Types$statusFromString = function (s) {
	switch (s) {
		case 'open':
			return $author$project$Types$Open;
		case 'in_progress':
			return $author$project$Types$InProgress;
		case 'blocked':
			return $author$project$Types$Blocked;
		case 'deferred':
			return $author$project$Types$Deferred;
		case 'draft':
			return $author$project$Types$Draft;
		case 'closed':
			return $author$project$Types$Closed;
		case 'tombstone':
			return $author$project$Types$Tombstone;
		case 'pinned':
			return $author$project$Types$Pinned;
		default:
			return $author$project$Types$Other(s);
	}
};
var $author$project$Types$beadDecoder = A2(
	$author$project$Types$andMap,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'runs',
				$elm$json$Json$Decode$list($author$project$Types$runSpanDecoder)),
				$elm$json$Json$Decode$succeed(_List_Nil)
			])),
	A2(
		$author$project$Types$andMap,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					'run',
					$elm$json$Json$Decode$nullable($author$project$Types$runTagDecoder)),
					$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
				])),
		A2(
			$author$project$Types$andMap,
			A2($elm$json$Json$Decode$field, 'closeReason', $elm$json$Json$Decode$string),
			A2(
				$author$project$Types$andMap,
				A2(
					$elm$json$Json$Decode$field,
					'closedMs',
					$elm$json$Json$Decode$nullable($elm$json$Json$Decode$int)),
				A2(
					$author$project$Types$andMap,
					A2($elm$json$Json$Decode$field, 'updatedMs', $elm$json$Json$Decode$int),
					A2(
						$author$project$Types$andMap,
						A2($elm$json$Json$Decode$field, 'createdMs', $elm$json$Json$Decode$int),
						A2(
							$author$project$Types$andMap,
							A2(
								$elm$json$Json$Decode$field,
								'epics',
								$elm$json$Json$Decode$list($author$project$Types$epicRefDecoder)),
							A2(
								$author$project$Types$andMap,
								A2($elm$json$Json$Decode$field, 'estMin', $elm$json$Json$Decode$int),
								A2(
									$author$project$Types$andMap,
									A2(
										$elm$json$Json$Decode$field,
										'dueMs',
										$elm$json$Json$Decode$nullable($elm$json$Json$Decode$int)),
									A2(
										$author$project$Types$andMap,
										A2($elm$json$Json$Decode$field, 'estDays', $elm$json$Json$Decode$int),
										A2(
											$author$project$Types$andMap,
											A2($elm$json$Json$Decode$field, 'due', $elm$json$Json$Decode$string),
											A2(
												$author$project$Types$andMap,
												A2(
													$elm$json$Json$Decode$field,
													'deps',
													$elm$json$Json$Decode$list($author$project$Types$depDecoder)),
												A2(
													$author$project$Types$andMap,
													$elm$json$Json$Decode$oneOf(
														_List_fromArray(
															[
																A2($elm$json$Json$Decode$field, 'frees', $elm$json$Json$Decode$int),
																$elm$json$Json$Decode$succeed(0)
															])),
													A2(
														$author$project$Types$andMap,
														A2($elm$json$Json$Decode$field, 'dependentCount', $elm$json$Json$Decode$int),
														A2(
															$author$project$Types$andMap,
															A2($elm$json$Json$Decode$field, 'depCount', $elm$json$Json$Decode$int),
															A2(
																$author$project$Types$andMap,
																A2(
																	$elm$json$Json$Decode$field,
																	'labels',
																	$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
																A2(
																	$author$project$Types$andMap,
																	A2($elm$json$Json$Decode$field, 'owner', $elm$json$Json$Decode$string),
																	A2(
																		$author$project$Types$andMap,
																		A2($elm$json$Json$Decode$field, 'assignee', $elm$json$Json$Decode$string),
																		A2(
																			$author$project$Types$andMap,
																			A2($elm$json$Json$Decode$field, 'priority', $elm$json$Json$Decode$int),
																			A2(
																				$author$project$Types$andMap,
																				A2($elm$json$Json$Decode$field, 'kind', $elm$json$Json$Decode$string),
																				A2(
																					$author$project$Types$andMap,
																					A2(
																						$elm$json$Json$Decode$map,
																						$author$project$Types$statusFromString,
																						A2($elm$json$Json$Decode$field, 'status', $elm$json$Json$Decode$string)),
																					A2(
																						$author$project$Types$andMap,
																						A2($elm$json$Json$Decode$field, 'description', $elm$json$Json$Decode$string),
																						A2(
																							$author$project$Types$andMap,
																							A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
																							A2(
																								$author$project$Types$andMap,
																								A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
																								$elm$json$Json$Decode$succeed($author$project$Types$Bead)))))))))))))))))))))))));
var $author$project$Main$getBead = F2(
	function (name, id) {
		return $elm$http$Http$get(
			{
				j: A2(
					$elm$http$Http$expectJson,
					$author$project$Main$GotBead(id),
					$author$project$Types$beadDecoder),
				l: A2($author$project$Main$repoUrl, name, '/beads/' + id)
			});
	});
var $author$project$Main$GotBeads = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Main$getBeads = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotBeads(name),
				$elm$json$Json$Decode$list($author$project$Types$beadDecoder)),
			l: A2($author$project$Main$repoUrl, name, '/beads')
		});
};
var $author$project$Main$GotBoard = F3(
	function (a, b, c) {
		return {$: 26, a: a, b: b, c: c};
	});
var $author$project$Agile$Cell = F3(
	function (title, ids, move) {
		return {bp: ids, ai: move, W: title};
	});
var $author$project$Agile$Lane = F6(
	function (title, accent, note, ids, move, cells) {
		return {aE: accent, b_: cells, bp: ids, ai: move, aL: note, W: title};
	});
var $author$project$Agile$ids = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			A2(
			$elm$json$Json$Decode$field,
			'ids',
			$elm$json$Json$Decode$list($elm$json$Json$Decode$string)),
			$elm$json$Json$Decode$succeed(_List_Nil)
		]));
var $elm$json$Json$Decode$map6 = _Json_map6;
var $elm$json$Json$Decode$maybe = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			]));
};
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Agile$moveField = A2(
	$elm$json$Json$Decode$map,
	$elm$core$Maybe$andThen(
		function (v) {
			return _Utils_eq(v, $elm$json$Json$Encode$null) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(v);
		}),
	$elm$json$Json$Decode$maybe(
		A2($elm$json$Json$Decode$field, 'move', $elm$json$Json$Decode$value)));
var $author$project$Agile$laneDecoder = A7(
	$elm$json$Json$Decode$map6,
	$author$project$Agile$Lane,
	A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'accent', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'note', $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])),
	$author$project$Agile$ids,
	$author$project$Agile$moveField,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'cells',
				$elm$json$Json$Decode$list(
					A4(
						$elm$json$Json$Decode$map3,
						$author$project$Agile$Cell,
						A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
						$author$project$Agile$ids,
						$author$project$Agile$moveField))),
				$elm$json$Json$Decode$succeed(_List_Nil)
			])));
var $author$project$Main$getBoards = function (name) {
	return A2(
		$elm$core$List$map,
		function (b) {
			return $elm$http$Http$get(
				{
					j: A2(
						$elm$http$Http$expectJson,
						A2($author$project$Main$GotBoard, name, b),
						$elm$json$Json$Decode$list($author$project$Agile$laneDecoder)),
					l: A2($author$project$Main$repoUrl, name, '/board/' + b)
				});
		},
		_List_fromArray(
			['kanban', 'roadmap', 'waves', 'matrix']));
};
var $author$project$Main$GotChat = F2(
	function (a, b) {
		return {$: 55, a: a, b: b};
	});
var $author$project$Chat$Message = F7(
	function (bead, title, id, author, created, text, mentions) {
		return {bC: author, bY: bead, cJ: created, bo: id, eH: mentions, aR: text, W: title};
	});
var $elm$json$Json$Decode$map7 = _Json_map7;
var $author$project$Chat$str = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			]));
};
var $author$project$Chat$decoder = A8(
	$elm$json$Json$Decode$map7,
	$author$project$Chat$Message,
	$author$project$Chat$str('bead'),
	$author$project$Chat$str('title'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
				A2(
				$elm$json$Json$Decode$field,
				'id',
				A2($elm$json$Json$Decode$map, $elm$core$String$fromInt, $elm$json$Json$Decode$int)),
				$elm$json$Json$Decode$succeed('')
			])),
	$author$project$Chat$str('author'),
	$author$project$Chat$str('created'),
	$author$project$Chat$str('text'),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'mentions',
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
							$elm$json$Json$Decode$null(_List_Nil)
						]))),
				$elm$json$Json$Decode$succeed(_List_Nil)
			])));
var $author$project$Main$getChat = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotChat(name),
				$elm$json$Json$Decode$list($author$project$Chat$decoder)),
			l: A2($author$project$Main$repoUrl, name, '/discussions')
		});
};
var $author$project$Main$GotComments = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Types$Comment = F4(
	function (id, author, text, created) {
		return {bC: author, cJ: created, bo: id, aR: text};
	});
var $author$project$Types$commentDecoder = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Types$Comment,
	A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'author', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'text', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'created', $elm$json$Json$Decode$string));
var $author$project$Main$getComments = F2(
	function (name, id) {
		return $elm$http$Http$get(
			{
				j: A2(
					$elm$http$Http$expectJson,
					$author$project$Main$GotComments(id),
					$elm$json$Json$Decode$list($author$project$Types$commentDecoder)),
				l: A2($author$project$Main$repoUrl, name, '/beads/' + (id + '/comments'))
			});
	});
var $author$project$Main$GotDayTokens = F2(
	function (a, b) {
		return {$: 54, a: a, b: b};
	});
var $author$project$Tokens$Day = F3(
	function (day, model, tokens) {
		return {bf: day, c2: model, dG: tokens};
	});
var $author$project$Tokens$Keyed = F3(
	function (key, runs, tokens) {
		return {at: key, fc: runs, dG: tokens};
	});
var $author$project$Tokens$Route = F8(
	function (model, effort, runs, tokens, success, failure, pointsDone, tokensPerPoint) {
		return {b2: effort, b3: failure, c2: model, e$: pointsDone, fc: runs, cp: success, dG: tokens, fp: tokensPerPoint};
	});
var $author$project$Tokens$Spend = F6(
	function (id, title, runs, tokens, attempts, outcome) {
		return {bX: attempts, bo: id, ce: outcome, fc: runs, W: title, dG: tokens};
	});
var $author$project$Tokens$Tokens = function (total) {
	return function (usage) {
		return function (cacheHitPct) {
			return function (byModel) {
				return function (byRoute) {
					return function (byDay) {
						return function (byBead) {
							return function (byEpic) {
								return function (waste) {
									return function (reported) {
										return {cA: byBead, dZ: byDay, cB: byEpic, bb: byModel, bE: byRoute, bZ: cacheHitPct, ci: reported, aU: total, dJ: usage, dL: waste};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Tokens$Usage = F4(
	function (input, output, cacheWrite, cacheRead) {
		return {cC: cacheRead, cD: cacheWrite, c$: input, da: output};
	});
var $author$project$Tokens$andMap = $elm$json$Json$Decode$map2($elm$core$Basics$apR);
var $author$project$Tokens$int = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			]));
};
var $author$project$Tokens$list = F2(
	function (name, d) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					name,
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								$elm$json$Json$Decode$list(d),
								$elm$json$Json$Decode$null(_List_Nil)
							]))),
					$elm$json$Json$Decode$succeed(_List_Nil)
				]));
	});
var $author$project$Tokens$decoder = A2(
	$author$project$Tokens$andMap,
	A2(
		$elm$json$Json$Decode$field,
		'reported',
		A3(
			$elm$json$Json$Decode$map2,
			$elm$core$Tuple$pair,
			$author$project$Tokens$int('tokens'),
			$author$project$Tokens$int('costCents'))),
	A2(
		$author$project$Tokens$andMap,
		A2(
			$elm$json$Json$Decode$field,
			'waste',
			A3(
				$elm$json$Json$Decode$map2,
				$elm$core$Tuple$pair,
				$author$project$Tokens$int('tokens'),
				$author$project$Tokens$int('beads'))),
		A2(
			$author$project$Tokens$andMap,
			A2(
				$author$project$Tokens$list,
				'byEpic',
				A3(
					$elm$json$Json$Decode$map2,
					$elm$core$Tuple$pair,
					A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
					$author$project$Tokens$int('tokens'))),
			A2(
				$author$project$Tokens$andMap,
				A2(
					$author$project$Tokens$list,
					'byBead',
					A2(
						$author$project$Tokens$andMap,
						$elm$json$Json$Decode$oneOf(
							_List_fromArray(
								[
									A2($elm$json$Json$Decode$field, 'outcome', $elm$json$Json$Decode$string),
									$elm$json$Json$Decode$succeed('')
								])),
						A2(
							$author$project$Tokens$andMap,
							$author$project$Tokens$int('attempts'),
							A2(
								$author$project$Tokens$andMap,
								$author$project$Tokens$int('tokens'),
								A2(
									$author$project$Tokens$andMap,
									$author$project$Tokens$int('runs'),
									A2(
										$author$project$Tokens$andMap,
										A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
										A2(
											$author$project$Tokens$andMap,
											A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
											$elm$json$Json$Decode$succeed($author$project$Tokens$Spend)))))))),
				A2(
					$author$project$Tokens$andMap,
					A2(
						$author$project$Tokens$list,
						'byDay',
						A4(
							$elm$json$Json$Decode$map3,
							$author$project$Tokens$Day,
							A2($elm$json$Json$Decode$field, 'day', $elm$json$Json$Decode$string),
							A2($elm$json$Json$Decode$field, 'model', $elm$json$Json$Decode$string),
							$author$project$Tokens$int('tokens'))),
					A2(
						$author$project$Tokens$andMap,
						A2(
							$author$project$Tokens$list,
							'byModelEffort',
							A2(
								$author$project$Tokens$andMap,
								$author$project$Tokens$int('tokensPerPoint'),
								A2(
									$author$project$Tokens$andMap,
									$author$project$Tokens$int('pointsDone'),
									A2(
										$author$project$Tokens$andMap,
										$author$project$Tokens$int('failure'),
										A2(
											$author$project$Tokens$andMap,
											$author$project$Tokens$int('success'),
											A2(
												$author$project$Tokens$andMap,
												$author$project$Tokens$int('tokens'),
												A2(
													$author$project$Tokens$andMap,
													$author$project$Tokens$int('runs'),
													A2(
														$author$project$Tokens$andMap,
														A2($elm$json$Json$Decode$field, 'effort', $elm$json$Json$Decode$string),
														A2(
															$author$project$Tokens$andMap,
															A2($elm$json$Json$Decode$field, 'model', $elm$json$Json$Decode$string),
															$elm$json$Json$Decode$succeed($author$project$Tokens$Route)))))))))),
						A2(
							$author$project$Tokens$andMap,
							A2(
								$author$project$Tokens$list,
								'byModel',
								A4(
									$elm$json$Json$Decode$map3,
									$author$project$Tokens$Keyed,
									A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
									$author$project$Tokens$int('runs'),
									$author$project$Tokens$int('tokens'))),
							A2(
								$author$project$Tokens$andMap,
								$author$project$Tokens$int('cacheHitPct'),
								A2(
									$author$project$Tokens$andMap,
									A2(
										$elm$json$Json$Decode$field,
										'usage',
										A5(
											$elm$json$Json$Decode$map4,
											$author$project$Tokens$Usage,
											$author$project$Tokens$int('in'),
											$author$project$Tokens$int('out'),
											$author$project$Tokens$int('cacheWrite'),
											$author$project$Tokens$int('cacheRead'))),
									A2(
										$author$project$Tokens$andMap,
										$author$project$Tokens$int('total'),
										$elm$json$Json$Decode$succeed($author$project$Tokens$Tokens)))))))))));
var $author$project$Main$getDayTokens = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotDayTokens(name),
				$author$project$Tokens$decoder),
			l: A2($author$project$Main$repoUrl, name, '/tokens')
		});
};
var $author$project$Main$GotEdges = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Types$Edge = F4(
	function (from, toRepo, to, kind) {
		return {Y: from, eB: kind, al: to, fl: toRepo};
	});
var $author$project$Types$edgeDecoder = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Types$Edge,
	A2($elm$json$Json$Decode$field, 'from', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'toRepo', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'to', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'type', $elm$json$Json$Decode$string));
var $author$project$Main$getEdges = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotEdges(name),
				$elm$json$Json$Decode$list($author$project$Types$edgeDecoder)),
			l: A2($author$project$Main$repoUrl, name, '/edges')
		});
};
var $author$project$Main$GotEvents = function (a) {
	return {$: 51, a: a};
};
var $author$project$Notes$Feed = F2(
	function (seq, events) {
		return {ek: events, ad: seq};
	});
var $elm$json$Json$Decode$map8 = _Json_map8;
var $author$project$Notes$str = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			]));
};
var $author$project$Notes$decoder = A2(
	$elm$json$Json$Decode$andThen,
	function (e) {
		return A2(
			$elm$json$Json$Decode$map,
			function (i) {
				return _Utils_update(
					e,
					{ew: i});
			},
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'important', $elm$json$Json$Decode$bool),
						$elm$json$Json$Decode$succeed(false)
					])));
	},
	A9(
		$elm$json$Json$Decode$map8,
		F8(
			function (seq, at, repo, bead, title, kind, text, actor) {
				return {cs: actor, cw: at, bY: bead, ew: false, eB: kind, ch: repo, ad: seq, aR: text, W: title};
			}),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'seq', $elm$json$Json$Decode$int),
					$elm$json$Json$Decode$succeed(0)
				])),
		$author$project$Notes$str('at'),
		$author$project$Notes$str('repo'),
		$author$project$Notes$str('bead'),
		$author$project$Notes$str('title'),
		$author$project$Notes$str('kind'),
		$author$project$Notes$str('text'),
		$author$project$Notes$str('actor')));
var $author$project$Notes$feedDecoder = A3(
	$elm$json$Json$Decode$map2,
	$author$project$Notes$Feed,
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, 'seq', $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$field,
				'events',
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							$elm$json$Json$Decode$list($author$project$Notes$decoder),
							$elm$json$Json$Decode$null(_List_Nil)
						]))),
				$elm$json$Json$Decode$succeed(_List_Nil)
			])));
var $author$project$Main$getEvents = function (since) {
	return $elm$http$Http$get(
		{
			j: A2($elm$http$Http$expectJson, $author$project$Main$GotEvents, $author$project$Notes$feedDecoder),
			l: '/api/events?since=' + $elm$core$String$fromInt(since)
		});
};
var $author$project$Main$GotGating = F2(
	function (a, b) {
		return {$: 8, a: a, b: b};
	});
var $author$project$Layout$Gate = F3(
	function (id, step, frees) {
		return {bK: frees, bo: id, dz: step};
	});
var $author$project$Layout$Gating = F4(
	function (open, gates, needs, critical) {
		return {cK: critical, b5: gates, c3: needs, c8: open};
	});
var $elm$json$Json$Decode$index = _Json_decodeIndex;
var $author$project$Layout$gatingDecoder = A5(
	$elm$json$Json$Decode$map4,
	$author$project$Layout$Gating,
	A2($elm$json$Json$Decode$field, 'open', $elm$json$Json$Decode$int),
	A2(
		$elm$json$Json$Decode$field,
		'gates',
		$elm$json$Json$Decode$list(
			A4(
				$elm$json$Json$Decode$map3,
				$author$project$Layout$Gate,
				A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$field, 'step', $elm$json$Json$Decode$int),
				A2($elm$json$Json$Decode$field, 'frees', $elm$json$Json$Decode$int)))),
	A2(
		$elm$json$Json$Decode$field,
		'needs',
		$elm$json$Json$Decode$list(
			A3(
				$elm$json$Json$Decode$map2,
				$elm$core$Tuple$pair,
				A2($elm$json$Json$Decode$index, 0, $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$index, 1, $elm$json$Json$Decode$string)))),
	A2(
		$elm$json$Json$Decode$field,
		'critical',
		$elm$json$Json$Decode$list($elm$json$Json$Decode$string)));
var $author$project$Main$getGating = F2(
	function (name, target_) {
		return $elm$http$Http$get(
			{
				j: A2(
					$elm$http$Http$expectJson,
					$author$project$Main$GotGating(name),
					$author$project$Layout$gatingDecoder),
				l: A2(
					$author$project$Main$repoUrl,
					name,
					'/unblock' + A2(
						$elm$core$Maybe$withDefault,
						'',
						A2(
							$elm$core$Maybe$map,
							function (t) {
								return '?id=' + $elm$url$Url$percentEncode(t);
							},
							target_)))
			});
	});
var $author$project$Main$GotHits = F3(
	function (a, b, c) {
		return {$: 36, a: a, b: b, c: c};
	});
var $author$project$Types$Hit = F6(
	function (repo, id, title, status, field, snippet) {
		return {cT: field, bo: id, ch: repo, dw: snippet, cn: status, W: title};
	});
var $author$project$Types$hitDecoder = A7(
	$elm$json$Json$Decode$map6,
	$author$project$Types$Hit,
	A2($elm$json$Json$Decode$field, 'repo', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'status', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'field', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'snippet', $elm$json$Json$Decode$string));
var $author$project$Main$getHits = F2(
	function (query, fuzzy) {
		return $elm$http$Http$get(
			{
				j: A2(
					$elm$http$Http$expectJson,
					A2($author$project$Main$GotHits, query, fuzzy),
					A2(
						$elm$json$Json$Decode$field,
						'hits',
						$elm$json$Json$Decode$list($author$project$Types$hitDecoder))),
				l: '/api/search?mode=' + ((fuzzy ? 'fuzzy' : 'exact') + ('&q=' + $elm$url$Url$percentEncode(query)))
			});
	});
var $author$project$Main$GotLanes = function (a) {
	return {$: 56, a: a};
};
var $author$project$Lanes$Lanes = F2(
	function (live, recent) {
		return {b8: live, dj: recent};
	});
var $author$project$Lanes$Lane = function (repo) {
	return function (bead) {
		return function (title) {
			return function (agent) {
				return function (model) {
					return function (effort) {
						return function (elapsedMs) {
							return function (tokens) {
								return function (etaMs) {
									return function (state) {
										return {dQ: agent, bY: bead, b2: effort, bH: elapsedMs, cS: etaMs, c2: model, ch: repo, cm: state, W: title, dG: tokens};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Lanes$int = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$int),
				$elm$json$Json$Decode$succeed(0)
			]));
};
var $author$project$Lanes$str = function (name) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			]));
};
var $author$project$Lanes$laneDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (f) {
		return A3(
			$elm$json$Json$Decode$map2,
			F2(
				function (eta, state) {
					return A2(f, eta, state);
				}),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2(
						$elm$json$Json$Decode$field,
						'etaMs',
						$elm$json$Json$Decode$nullable($elm$json$Json$Decode$int)),
						$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
					])),
			$author$project$Lanes$str('state'));
	},
	A9(
		$elm$json$Json$Decode$map8,
		$author$project$Lanes$Lane,
		$author$project$Lanes$str('repo'),
		$author$project$Lanes$str('bead'),
		$author$project$Lanes$str('title'),
		$author$project$Lanes$str('agent'),
		$author$project$Lanes$str('model'),
		$author$project$Lanes$str('effort'),
		$author$project$Lanes$int('elapsedMs'),
		$author$project$Lanes$int('tokens')));
var $author$project$Lanes$decoder = function () {
	var list = function (name) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					name,
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								$elm$json$Json$Decode$list($author$project$Lanes$laneDecoder),
								$elm$json$Json$Decode$null(_List_Nil)
							]))),
					$elm$json$Json$Decode$succeed(_List_Nil)
				]));
	};
	return A3(
		$elm$json$Json$Decode$map2,
		$author$project$Lanes$Lanes,
		list('live'),
		list('recent'));
}();
var $author$project$Main$getLanes = $elm$http$Http$get(
	{
		j: A2($elm$http$Http$expectJson, $author$project$Main$GotLanes, $author$project$Lanes$decoder),
		l: '/api/lanes'
	});
var $author$project$Main$GotMetrics = F2(
	function (a, b) {
		return {$: 24, a: a, b: b};
	});
var $author$project$Metrics$Aged = F3(
	function (id, title, hours) {
		return {cZ: hours, bo: id, W: title};
	});
var $author$project$Metrics$AgentCap = F2(
	function (agent, capacity) {
		return {dQ: agent, bF: capacity};
	});
var $author$project$Metrics$Metrics = function (beads) {
	return function (closed) {
		return function (wip) {
			return function (blocked) {
				return function (pointsTotal) {
					return function (pointsDone) {
						return function (pointsRemaining) {
							return function (weighed) {
								return function (velocity) {
									return function (avgVelocity) {
										return function (forecastWeeks) {
											return function (reports) {
												return function (outcomes) {
													return function (successRate) {
														return function (reworkRate) {
															return function (testPassPct) {
																return function (estimateSamples) {
																	return function (estimateMape) {
																		return function (estimateBias) {
																			return function (minutesPerPoint) {
																				return function (tokensPerPoint) {
																					return function (costCentsPerPoint) {
																						return function (flowEfficiency) {
																							return function (agents) {
																								return function (capacity) {
																									return function (utilization) {
																										return function (aging) {
																											return function (weights) {
																												return function (complexity) {
																													return function (findings) {
																														return function (lowConfid) {
																															return function (leadMedianH) {
																																return {bW: agents, cu: aging, dT: avgVelocity, bD: beads, cy: blocked, bF: capacity, cH: closed, d2: complexity, d3: costCentsPerPoint, eh: estimateBias, ei: estimateMape, ej: estimateSamples, ep: findings, eq: flowEfficiency, er: forecastWeeks, eC: leadMedianH, eG: lowConfid, eK: minutesPerPoint, c9: outcomes, e$: pointsDone, e0: pointsRemaining, e1: pointsTotal, dl: reports, dp: reworkRate, dD: successRate, cr: testPassPct, fp: tokensPerPoint, fu: utilization, dK: velocity, fw: weighed, fx: weights, fy: wip};
																															};
																														};
																													};
																												};
																											};
																										};
																									};
																								};
																							};
																						};
																					};
																				};
																			};
																		};
																	};
																};
															};
														};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Metrics$Week = F3(
	function (start, points, closed) {
		return {cH: closed, cf: points, dx: start};
	});
var $author$project$Metrics$andMap = $elm$json$Json$Decode$map2($elm$core$Basics$apR);
var $author$project$Metrics$int = function (name) {
	return A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$int);
};
var $author$project$Metrics$Level = F3(
	function (level, beads, success) {
		return {bD: beads, eF: level, cp: success};
	});
var $author$project$Metrics$levelDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Metrics$Level,
	$author$project$Metrics$int('level'),
	$author$project$Metrics$int('beads'),
	$author$project$Metrics$int('success'));
var $author$project$Metrics$list = F2(
	function (name, d) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					name,
					$elm$json$Json$Decode$list(d)),
					$elm$json$Json$Decode$succeed(_List_Nil)
				]));
	});
var $author$project$Metrics$opt = function (name) {
	return $elm$json$Json$Decode$maybe(
		A2($elm$json$Json$Decode$field, name, $elm$json$Json$Decode$float));
};
var $author$project$Metrics$decoder = A2(
	$author$project$Metrics$andMap,
	A2($elm$json$Json$Decode$field, 'leadMedianH', $elm$json$Json$Decode$float),
	A2(
		$author$project$Metrics$andMap,
		$author$project$Metrics$int('lowConfid'),
		A2(
			$author$project$Metrics$andMap,
			$author$project$Metrics$int('findings'),
			A2(
				$author$project$Metrics$andMap,
				A2($author$project$Metrics$list, 'complexity', $author$project$Metrics$levelDecoder),
				A2(
					$author$project$Metrics$andMap,
					A2($author$project$Metrics$list, 'weights', $author$project$Metrics$levelDecoder),
					A2(
						$author$project$Metrics$andMap,
						A2(
							$author$project$Metrics$list,
							'aging',
							A4(
								$elm$json$Json$Decode$map3,
								$author$project$Metrics$Aged,
								A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
								A2($elm$json$Json$Decode$field, 'title', $elm$json$Json$Decode$string),
								A2($elm$json$Json$Decode$field, 'hours', $elm$json$Json$Decode$float))),
						A2(
							$author$project$Metrics$andMap,
							$author$project$Metrics$opt('utilization'),
							A2(
								$author$project$Metrics$andMap,
								$author$project$Metrics$int('capacity'),
								A2(
									$author$project$Metrics$andMap,
									A2(
										$author$project$Metrics$list,
										'agents',
										A3(
											$elm$json$Json$Decode$map2,
											$author$project$Metrics$AgentCap,
											A2($elm$json$Json$Decode$field, 'agent', $elm$json$Json$Decode$string),
											$author$project$Metrics$int('capacity'))),
									A2(
										$author$project$Metrics$andMap,
										$author$project$Metrics$opt('flowEfficiency'),
										A2(
											$author$project$Metrics$andMap,
											$author$project$Metrics$opt('costCentsPerPoint'),
											A2(
												$author$project$Metrics$andMap,
												$author$project$Metrics$opt('tokensPerPoint'),
												A2(
													$author$project$Metrics$andMap,
													$author$project$Metrics$opt('minutesPerPoint'),
													A2(
														$author$project$Metrics$andMap,
														$author$project$Metrics$opt('estimateBias'),
														A2(
															$author$project$Metrics$andMap,
															$author$project$Metrics$opt('estimateMape'),
															A2(
																$author$project$Metrics$andMap,
																$author$project$Metrics$int('estimateSamples'),
																A2(
																	$author$project$Metrics$andMap,
																	$author$project$Metrics$opt('testPassPct'),
																	A2(
																		$author$project$Metrics$andMap,
																		$author$project$Metrics$opt('reworkRate'),
																		A2(
																			$author$project$Metrics$andMap,
																			$author$project$Metrics$opt('successRate'),
																			A2(
																				$author$project$Metrics$andMap,
																				$elm$json$Json$Decode$oneOf(
																					_List_fromArray(
																						[
																							A2(
																							$elm$json$Json$Decode$field,
																							'outcomes',
																							$elm$json$Json$Decode$keyValuePairs($elm$json$Json$Decode$int)),
																							$elm$json$Json$Decode$succeed(_List_Nil)
																						])),
																				A2(
																					$author$project$Metrics$andMap,
																					$author$project$Metrics$int('reports'),
																					A2(
																						$author$project$Metrics$andMap,
																						$author$project$Metrics$opt('forecastWeeks'),
																						A2(
																							$author$project$Metrics$andMap,
																							$author$project$Metrics$opt('avgVelocity'),
																							A2(
																								$author$project$Metrics$andMap,
																								A2(
																									$author$project$Metrics$list,
																									'velocity',
																									A4(
																										$elm$json$Json$Decode$map3,
																										$author$project$Metrics$Week,
																										A2($elm$json$Json$Decode$field, 'start', $elm$json$Json$Decode$string),
																										$author$project$Metrics$int('points'),
																										$author$project$Metrics$int('closed'))),
																								A2(
																									$author$project$Metrics$andMap,
																									$author$project$Metrics$int('weighed'),
																									A2(
																										$author$project$Metrics$andMap,
																										$author$project$Metrics$int('pointsRemaining'),
																										A2(
																											$author$project$Metrics$andMap,
																											$author$project$Metrics$int('pointsDone'),
																											A2(
																												$author$project$Metrics$andMap,
																												$author$project$Metrics$int('pointsTotal'),
																												A2(
																													$author$project$Metrics$andMap,
																													$author$project$Metrics$int('blocked'),
																													A2(
																														$author$project$Metrics$andMap,
																														$author$project$Metrics$int('wip'),
																														A2(
																															$author$project$Metrics$andMap,
																															$author$project$Metrics$int('closed'),
																															A2(
																																$author$project$Metrics$andMap,
																																$author$project$Metrics$int('beads'),
																																$elm$json$Json$Decode$succeed($author$project$Metrics$Metrics)))))))))))))))))))))))))))))))));
var $author$project$Main$getMetrics = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotMetrics(name),
				$author$project$Metrics$decoder),
			l: A2($author$project$Main$repoUrl, name, '/metrics')
		});
};
var $author$project$Main$GotSessions = function (a) {
	return {$: 5, a: a};
};
var $author$project$Types$Session = F3(
	function (nick, cwd, status) {
		return {d5: cwd, cb: nick, cn: status};
	});
var $author$project$Types$sessionDecoder = A4(
	$elm$json$Json$Decode$map3,
	$author$project$Types$Session,
	A2($elm$json$Json$Decode$field, 'nick', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'cwd', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'status', $elm$json$Json$Decode$string));
var $author$project$Main$getSessions = $elm$http$Http$get(
	{
		j: A2(
			$elm$http$Http$expectJson,
			$author$project$Main$GotSessions,
			$elm$json$Json$Decode$list($author$project$Types$sessionDecoder)),
		l: '/api/sessions'
	});
var $author$project$Main$GotTokens = F2(
	function (a, b) {
		return {$: 25, a: a, b: b};
	});
var $author$project$Main$getTokens = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotTokens(name),
				$author$project$Tokens$decoder),
			l: A2($author$project$Main$repoUrl, name, '/tokens')
		});
};
var $author$project$Main$GotVersion = F2(
	function (a, b) {
		return {$: 9, a: a, b: b};
	});
var $author$project$Main$getVersion = function (name) {
	return $elm$http$Http$get(
		{
			j: A2(
				$elm$http$Http$expectJson,
				$author$project$Main$GotVersion(name),
				A2($elm$json$Json$Decode$field, 'v', $elm$json$Json$Decode$string)),
			l: A2($author$project$Main$repoUrl, name, '/version')
		});
};
var $author$project$Main$httpError = function (e) {
	switch (e.$) {
		case 0:
			var u = e.a;
			return 'bad url ' + u;
		case 1:
			return 'timeout';
		case 2:
			return 'network error';
		case 3:
			var code = e.a;
			return 'status ' + $elm$core$String$fromInt(code);
		default:
			var b = e.a;
			return b;
	}
};
var $elm$core$String$indices = _String_indexes;
var $author$project$Nav$at = F2(
	function (i, xs) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, i, xs));
	});
var $author$project$Nav$index = F2(
	function (id, beads) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var b = _v0.b;
						return _Utils_eq(b.bo, id);
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, beads))));
	});
var $author$project$Nav$linear = F3(
	function (dir, sel, flat) {
		var _v0 = A2(
			$elm$core$Maybe$andThen,
			function (id) {
				return A2($author$project$Nav$index, id, flat);
			},
			sel);
		if (_v0.$ === 1) {
			return A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.bo;
				},
				$elm$core$List$head(flat));
		} else {
			var i = _v0.a;
			switch (dir) {
				case 2:
					return A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bo;
						},
						A2(
							$author$project$Nav$at,
							A2($elm$core$Basics$max, 0, i - 1),
							flat));
				case 3:
					return A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bo;
						},
						A2(
							$author$project$Nav$at,
							A2(
								$elm$core$Basics$min,
								$elm$core$List$length(flat) - 1,
								i + 1),
							flat));
				default:
					return sel;
			}
		}
	});
var $author$project$Scroll$into = F6(
	function (scroll, pad, start, size, view, margin) {
		return (_Utils_cmp(start - margin, scroll + pad) < 0) ? A2($elm$core$Basics$max, 0, (start - margin) - pad) : ((_Utils_cmp((start + size) + margin, scroll + view) > 0) ? (((start + size) + margin) - view) : scroll);
	});
var $author$project$Main$showIn = F4(
	function (container, pad, sideways, elId) {
		return A2(
			$elm$core$Task$attempt,
			function (_v1) {
				return $author$project$Main$NoOp;
			},
			A2(
				$elm$core$Task$andThen,
				function (_v0) {
					var v = _v0.a;
					var box = _v0.b;
					var el = _v0.c;
					var y = (el.ag.af - box.ag.af) + v.x.af;
					var x = (el.ag.aC - box.ag.aC) + v.x.aC;
					return A3(
						$elm$browser$Browser$Dom$setViewportOf,
						container,
						sideways ? A6($author$project$Scroll$into, v.x.aC, 0, x, el.ag.dO, v.x.dO, 16) : v.x.aC,
						A6($author$project$Scroll$into, v.x.af, pad, y, el.ag.bm, v.x.bm, 16));
				},
				A4(
					$elm$core$Task$map3,
					F3(
						function (v, box, el) {
							return _Utils_Tuple3(v, box, el);
						}),
					$elm$browser$Browser$Dom$getViewportOf(container),
					$elm$browser$Browser$Dom$getElement(container),
					$elm$browser$Browser$Dom$getElement(elId))));
	});
var $author$project$Main$reveal = function (which) {
	switch (which) {
		case 3:
			return A4($author$project$Main$showIn, 'wf', 46, false, 'sel');
		case 12:
			return A4($author$project$Main$showIn, 'rkpane', 0, true, 'sel');
		default:
			return A4($author$project$Main$showIn, 'main', 0, true, 'sel');
	}
};
var $author$project$Main$openDetail = F2(
	function (id, model) {
		var _v0 = _Utils_Tuple2(model.c, model.bD);
		if ((!_v0.a.$) && (_v0.b.$ === 2)) {
			var repo = _v0.a.a;
			var bs = _v0.b.a;
			var _v1 = $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (b) {
						return _Utils_eq(b.bo, id);
					},
					bs));
			if (!_v1.$) {
				var b = _v1.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							v: $elm$core$Maybe$Just(
								{
									bY: $author$project$Main$Ready(b),
									bd: $author$project$Main$Loading,
									bo: id
								})
						}),
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								A2($author$project$Main$getBead, repo, id),
								A2($author$project$Main$getComments, repo, id),
								$author$project$Main$reveal(model.b)
							])));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$moveTo = F2(
	function (target_, model) {
		if (!target_.$) {
			var id = target_.a;
			var next = _Utils_update(
				model,
				{
					F: $elm$core$Maybe$Just(id)
				});
			return (!_Utils_eq(model.v, $elm$core$Maybe$Nothing)) ? A2($author$project$Main$openDetail, id, next) : _Utils_Tuple2(
				next,
				$author$project$Main$reveal(next.b));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$openHit = F2(
	function (h, model) {
		return _Utils_eq(
			model.c,
			$elm$core$Maybe$Just(h.ch)) ? A2(
			$author$project$Main$openDetail,
			h.bo,
			_Utils_update(
				model,
				{
					F: $elm$core$Maybe$Just(h.bo)
				})) : _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bD: $author$project$Main$Loading,
					c: $elm$core$Maybe$Just(h.ch),
					v: $elm$core$Maybe$Nothing,
					bj: $elm$core$Maybe$Just(h.bo),
					F: $elm$core$Maybe$Just(h.bo),
					aB: $elm$core$Maybe$Nothing
				}),
			$elm$core$Platform$Cmd$batch(
				A2(
					$elm$core$List$cons,
					$author$project$Main$getBeads(h.ch),
					A2(
						$elm$core$List$cons,
						$author$project$Main$getEdges(h.ch),
						$author$project$Main$getBoards(h.ch)))));
	});
var $author$project$Main$openUrl = _Platform_outgoingPort('openUrl', $elm$json$Json$Encode$string);
var $author$project$Palette$GoRepo = function (a) {
	return {$: 1, a: a};
};
var $author$project$Keys$OpenNotes = {$: 29};
var $author$project$Keys$OpenSettings = {$: 28};
var $author$project$Keys$PickTheme = {$: 18};
var $author$project$Palette$Run = function (a) {
	return {$: 0, a: a};
};
var $author$project$Palette$covered = function (a) {
	switch (a.$) {
		case 17:
			return true;
		case 28:
			return true;
		case 18:
			return true;
		default:
			return false;
	}
};
var $author$project$Keys$keyName = function (k) {
	switch (k) {
		case ' ':
			return 'SPC';
		case 'Backspace':
			return '⌫';
		case 'Enter':
			return '⏎';
		default:
			return k;
	}
};
var $author$project$Palette$keyText = function (path) {
	return A2(
		$elm$core$String$join,
		' ',
		A2($elm$core$List$map, $author$project$Keys$keyName, path));
};
var $author$project$Keys$AddLabel = 9;
var $author$project$Keys$Align = function (a) {
	return {$: 11, a: a};
};
var $author$project$Keys$Ask = 2;
var $author$project$Scroll$AtBottom = 2;
var $author$project$Scroll$AtMiddle = 1;
var $author$project$Scroll$AtTop = 0;
var $author$project$Keys$Bottom = {$: 2};
var $author$project$Keys$Bump = function (a) {
	return {$: 4, a: a};
};
var $author$project$Keys$ClearEpic = 8;
var $author$project$Keys$Compose = function (a) {
	return {$: 22, a: a};
};
var $author$project$Keys$Discuss = 1;
var $author$project$Keys$Down = 3;
var $author$project$Keys$EpicsView = 4;
var $author$project$Keys$Find = function (a) {
	return {$: 6, a: a};
};
var $author$project$Keys$FlowView = 8;
var $author$project$Keys$Help = {$: 20};
var $author$project$Keys$IterationsView = 7;
var $author$project$Keys$Left = 0;
var $author$project$Keys$Link = 4;
var $author$project$Keys$ListView = 0;
var $author$project$Keys$MatrixView = 9;
var $author$project$Keys$MetricsView = 10;
var $author$project$Keys$Move = function (a) {
	return {$: 0, a: a};
};
var $author$project$Keys$Push = function (a) {
	return {$: 3, a: a};
};
var $author$project$Keys$Reload = {$: 19};
var $author$project$Keys$RemoveLabel = 10;
var $author$project$Keys$Rename = 3;
var $author$project$Keys$Reopen = {$: 25};
var $author$project$Keys$RepoStep = function (a) {
	return {$: 7, a: a};
};
var $author$project$Keys$Right = 1;
var $author$project$Keys$RoadmapView = 6;
var $author$project$Keys$Scroll = function (a) {
	return {$: 14, a: a};
};
var $author$project$Keys$Section = function (a) {
	return {$: 9, a: a};
};
var $author$project$Keys$SectionEdge = function (a) {
	return {$: 10, a: a};
};
var $author$project$Keys$SetEpic = 7;
var $author$project$Keys$SetPriority = function (a) {
	return {$: 24, a: a};
};
var $author$project$Keys$SetStatus = function (a) {
	return {$: 23, a: a};
};
var $author$project$Keys$ShowAllKeys = {$: 15};
var $author$project$Keys$Sponsor = {$: 16};
var $author$project$Keys$StoryMapView = 5;
var $author$project$Keys$Stretch = function (a) {
	return {$: 5, a: a};
};
var $author$project$Keys$Target = {$: 26};
var $author$project$Keys$TokensView = 11;
var $author$project$Keys$Top = {$: 1};
var $author$project$Keys$Up = 2;
var $author$project$Keys$ViewStep = function (a) {
	return {$: 8, a: a};
};
var $author$project$Keys$Zoom = function (a) {
	return {$: 12, a: a};
};
var $author$project$Keys$ZoomReset = {$: 13};
var $author$project$Keys$Prefix = function (a) {
	return {$: 1, a: a};
};
var $author$project$Keys$group = F3(
	function (key, label, bindings) {
		return {
			aH: $author$project$Keys$Prefix(bindings),
			at: key,
			bq: label
		};
	});
var $author$project$Keys$Do = function (a) {
	return {$: 0, a: a};
};
var $author$project$Keys$leaf = F3(
	function (key, label, action) {
		return {
			aH: $author$project$Keys$Do(action),
			at: key,
			bq: label
		};
	});
var $author$project$Keys$root = _List_fromArray(
	[
		A3(
		$author$project$Keys$leaf,
		'f',
		'find (fuzzy)',
		$author$project$Keys$Find(true)),
		A3(
		$author$project$Keys$leaf,
		's',
		'search (exact)',
		$author$project$Keys$Find(false)),
		A3(
		$author$project$Keys$leaf,
		'd',
		'scroll down',
		$author$project$Keys$Scroll(1)),
		A3(
		$author$project$Keys$leaf,
		'u',
		'scroll up',
		$author$project$Keys$Scroll(-1)),
		A3(
		$author$project$Keys$group,
		'[',
		'back',
		_List_fromArray(
			[
				A3(
				$author$project$Keys$leaf,
				'[',
				'previous section',
				$author$project$Keys$Section(-1)),
				A3(
				$author$project$Keys$leaf,
				'r',
				'previous repo',
				$author$project$Keys$RepoStep(-1)),
				A3(
				$author$project$Keys$leaf,
				'v',
				'previous view',
				$author$project$Keys$ViewStep(-1))
			])),
		A3(
		$author$project$Keys$group,
		']',
		'forward',
		_List_fromArray(
			[
				A3(
				$author$project$Keys$leaf,
				']',
				'next section',
				$author$project$Keys$Section(1)),
				A3(
				$author$project$Keys$leaf,
				'r',
				'next repo',
				$author$project$Keys$RepoStep(1)),
				A3(
				$author$project$Keys$leaf,
				'v',
				'next view',
				$author$project$Keys$ViewStep(1))
			])),
		A3(
		$author$project$Keys$leaf,
		'{',
		'section start',
		$author$project$Keys$SectionEdge(-1)),
		A3(
		$author$project$Keys$leaf,
		'}',
		'section end',
		$author$project$Keys$SectionEdge(1)),
		A3(
		$author$project$Keys$group,
		'z',
		'scroll',
		_List_fromArray(
			[
				A3(
				$author$project$Keys$leaf,
				't',
				'selection to top',
				$author$project$Keys$Align(0)),
				A3(
				$author$project$Keys$leaf,
				'z',
				'selection to middle',
				$author$project$Keys$Align(1)),
				A3(
				$author$project$Keys$leaf,
				'b',
				'selection to bottom',
				$author$project$Keys$Align(2))
			])),
		A3(
		$author$project$Keys$leaf,
		'Tab',
		'next view',
		$author$project$Keys$ViewStep(1)),
		A3(
		$author$project$Keys$leaf,
		'+',
		'zoom in (waterfall)',
		$author$project$Keys$Zoom(1)),
		A3(
		$author$project$Keys$leaf,
		'=',
		'zoom in (waterfall)',
		$author$project$Keys$Zoom(1)),
		A3(
		$author$project$Keys$leaf,
		'-',
		'zoom out (waterfall)',
		$author$project$Keys$Zoom(-1)),
		A3($author$project$Keys$leaf, '0', 'zoom: one day per cell', $author$project$Keys$ZoomReset),
		A3(
		$author$project$Keys$leaf,
		'h',
		'left',
		$author$project$Keys$Move(0)),
		A3(
		$author$project$Keys$leaf,
		'j',
		'down',
		$author$project$Keys$Move(3)),
		A3(
		$author$project$Keys$leaf,
		'k',
		'up',
		$author$project$Keys$Move(2)),
		A3(
		$author$project$Keys$leaf,
		'l',
		'right',
		$author$project$Keys$Move(1)),
		A3(
		$author$project$Keys$leaf,
		'H',
		'move card left',
		$author$project$Keys$Push(-1)),
		A3(
		$author$project$Keys$leaf,
		'L',
		'move card right',
		$author$project$Keys$Push(1)),
		A3($author$project$Keys$leaf, 'T', 'unblock: critical path to selection (again: clear)', $author$project$Keys$Target),
		A3(
		$author$project$Keys$leaf,
		'J',
		'lower priority',
		$author$project$Keys$Bump(1)),
		A3(
		$author$project$Keys$leaf,
		'K',
		'raise priority',
		$author$project$Keys$Bump(-1)),
		A3(
		$author$project$Keys$leaf,
		'<',
		'shorten task',
		$author$project$Keys$Stretch(-1)),
		A3(
		$author$project$Keys$leaf,
		'>',
		'extend task',
		$author$project$Keys$Stretch(1)),
		A3($author$project$Keys$leaf, 'G', 'bottom', $author$project$Keys$Bottom),
		A3($author$project$Keys$leaf, 'Enter', 'open discussion', $author$project$Keys$OpenDetail),
		A3(
		$author$project$Keys$leaf,
		'c',
		'comment',
		$author$project$Keys$Compose(1)),
		A3(
		$author$project$Keys$leaf,
		'a',
		'ask implementer',
		$author$project$Keys$Compose(2)),
		A3(
		$author$project$Keys$leaf,
		'n',
		'new bead',
		$author$project$Keys$Compose(0)),
		A3($author$project$Keys$leaf, '?', 'help', $author$project$Keys$Help),
		A3($author$project$Keys$leaf, ':', 'command palette (also Ctrl+k)', $author$project$Keys$OpenPalette),
		A3($author$project$Keys$leaf, 'N', 'notifications', $author$project$Keys$OpenNotes),
		A3(
		$author$project$Keys$group,
		'g',
		'go',
		_List_fromArray(
			[
				A3($author$project$Keys$leaf, 'g', 'top', $author$project$Keys$Top),
				A3(
				$author$project$Keys$leaf,
				't',
				'next view',
				$author$project$Keys$ViewStep(1)),
				A3(
				$author$project$Keys$leaf,
				'T',
				'previous view',
				$author$project$Keys$ViewStep(-1))
			])),
		A3(
		$author$project$Keys$group,
		' ',
		'leader',
		_List_fromArray(
			[
				A3(
				$author$project$Keys$group,
				'v',
				'view',
				_List_fromArray(
					[
						A3(
						$author$project$Keys$leaf,
						'l',
						'list',
						$author$project$Keys$Show(0)),
						A3(
						$author$project$Keys$leaf,
						'k',
						'kanban',
						$author$project$Keys$Show(1)),
						A3(
						$author$project$Keys$leaf,
						'g',
						'unblock: what gates the work',
						$author$project$Keys$Show(2)),
						A3(
						$author$project$Keys$leaf,
						'w',
						'waterfall',
						$author$project$Keys$Show(3)),
						A3(
						$author$project$Keys$leaf,
						'e',
						'epics',
						$author$project$Keys$Show(4)),
						A3(
						$author$project$Keys$leaf,
						'm',
						'story map',
						$author$project$Keys$Show(5)),
						A3(
						$author$project$Keys$leaf,
						'r',
						'roadmap',
						$author$project$Keys$Show(6)),
						A3(
						$author$project$Keys$leaf,
						'i',
						'waves',
						$author$project$Keys$Show(7)),
						A3(
						$author$project$Keys$leaf,
						'f',
						'flow metrics',
						$author$project$Keys$Show(8)),
						A3(
						$author$project$Keys$leaf,
						'x',
						'impact/effort matrix',
						$author$project$Keys$Show(9)),
						A3(
						$author$project$Keys$leaf,
						'd',
						'agent metrics',
						$author$project$Keys$Show(10)),
						A3(
						$author$project$Keys$leaf,
						'$',
						'tokenomics',
						$author$project$Keys$Show(11)),
						A3(
						$author$project$Keys$leaf,
						'p',
						'plan rings',
						$author$project$Keys$Show(12)),
						A3(
						$author$project$Keys$leaf,
						'c',
						'chat: discussions of all agents',
						$author$project$Keys$Show(13)),
						A3(
						$author$project$Keys$leaf,
						'a',
						'lanes: live agent runs',
						$author$project$Keys$Show(14))
					])),
				A3(
				$author$project$Keys$group,
				'e',
				'edit',
				_List_fromArray(
					[
						A3(
						$author$project$Keys$group,
						's',
						'status',
						_List_fromArray(
							[
								A3(
								$author$project$Keys$leaf,
								'o',
								'open',
								$author$project$Keys$SetStatus('open')),
								A3(
								$author$project$Keys$leaf,
								'p',
								'in progress',
								$author$project$Keys$SetStatus('in_progress')),
								A3(
								$author$project$Keys$leaf,
								'b',
								'blocked',
								$author$project$Keys$SetStatus('blocked')),
								A3(
								$author$project$Keys$leaf,
								'd',
								'deferred',
								$author$project$Keys$SetStatus('deferred')),
								A3(
								$author$project$Keys$leaf,
								'c',
								'closed',
								$author$project$Keys$SetStatus('closed'))
							])),
						A3(
						$author$project$Keys$group,
						'p',
						'priority',
						A2(
							$elm$core$List$map,
							function (n) {
								return A3(
									$author$project$Keys$leaf,
									$elm$core$String$fromInt(n),
									'P' + $elm$core$String$fromInt(n),
									$author$project$Keys$SetPriority(n));
							},
							_List_fromArray(
								[0, 1, 2, 3, 4]))),
						A3($author$project$Keys$leaf, 'o', 'reopen', $author$project$Keys$Reopen),
						A3(
						$author$project$Keys$leaf,
						't',
						'rename title',
						$author$project$Keys$Compose(3)),
						A3(
						$author$project$Keys$leaf,
						'e',
						'add to epic (id)',
						$author$project$Keys$Compose(7)),
						A3(
						$author$project$Keys$leaf,
						'x',
						'leave epic (id)',
						$author$project$Keys$Compose(8)),
						A3(
						$author$project$Keys$leaf,
						'l',
						'link to bead (id or repo:id)',
						$author$project$Keys$Compose(4)),
						A3(
						$author$project$Keys$leaf,
						'+',
						'add label',
						$author$project$Keys$Compose(9)),
						A3(
						$author$project$Keys$leaf,
						'-',
						'remove label',
						$author$project$Keys$Compose(10))
					])),
				A3(
				$author$project$Keys$group,
				'p',
				'project',
				_List_fromArray(
					[
						A3(
						$author$project$Keys$leaf,
						'a',
						'add repo (directory with .beads)',
						$author$project$Keys$Compose(5)),
						A3(
						$author$project$Keys$leaf,
						'r',
						'remove repo (type its name)',
						$author$project$Keys$Compose(6))
					])),
				A3($author$project$Keys$leaf, 't', 'theme (fuzzy, live)', $author$project$Keys$PickTheme),
				A3($author$project$Keys$leaf, ',', 'settings', $author$project$Keys$OpenSettings),
				A3($author$project$Keys$leaf, 'n', 'notifications', $author$project$Keys$OpenNotes),
				A3($author$project$Keys$leaf, 'r', 'reload', $author$project$Keys$Reload),
				A3($author$project$Keys$leaf, 'Backspace', 'ALL keys', $author$project$Keys$ShowAllKeys),
				A3($author$project$Keys$leaf, 'S', 'Sponsor <3 (opens in a new tab)', $author$project$Keys$Sponsor)
			]))
	]);
var $author$project$Keys$walk = F2(
	function (path, bindings) {
		return A2(
			$elm$core$List$concatMap,
			function (b) {
				var _v0 = b.aH;
				if (!_v0.$) {
					var a = _v0.a;
					return _List_fromArray(
						[
							_Utils_Tuple3(
							_Utils_ap(
								path,
								_List_fromArray(
									[b.at])),
							b.bq,
							a)
						]);
				} else {
					var next = _v0.a;
					return A2(
						$author$project$Keys$walk,
						_Utils_ap(
							path,
							_List_fromArray(
								[b.at])),
						next);
				}
			},
			bindings);
	});
var $author$project$Keys$leaves = A2($author$project$Keys$walk, _List_Nil, $author$project$Keys$root);
var $author$project$Palette$keysOf = function (a) {
	return A2(
		$elm$core$Maybe$withDefault,
		'',
		A2(
			$elm$core$Maybe$map,
			function (_v1) {
				var path = _v1.a;
				return $author$project$Palette$keyText(path);
			},
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var x = _v0.c;
						return _Utils_eq(x, a);
					},
					$author$project$Keys$leaves))));
};
var $elm$core$String$toLower = _String_toLower;
var $author$project$Palette$title = function (s) {
	return _Utils_ap(
		A2($elm$core$String$left, 1, s),
		$elm$core$String$toLower(
			A2($elm$core$String$dropLeft, 1, s)));
};
var $author$project$Keys$viewName = function (v) {
	switch (v) {
		case 0:
			return 'LIST';
		case 1:
			return 'KANBAN';
		case 2:
			return 'UNBLOCK';
		case 3:
			return 'WATERFALL';
		case 4:
			return 'EPICS';
		case 5:
			return 'STORY MAP';
		case 6:
			return 'ROADMAP';
		case 7:
			return 'WAVES';
		case 8:
			return 'FLOW';
		case 9:
			return 'MATRIX';
		case 10:
			return 'METRICS';
		case 11:
			return 'TOKENS';
		case 12:
			return 'RINGS';
		case 13:
			return 'CHAT';
		default:
			return 'LANES';
	}
};
var $author$project$Palette$entries = F2(
	function (views, repos) {
		return _Utils_ap(
			A2(
				$elm$core$List$map,
				function (v) {
					return {
						d1: $author$project$Palette$Run(
							$author$project$Keys$Show(v)),
						eA: $author$project$Palette$keysOf(
							$author$project$Keys$Show(v)),
						bq: 'View: ' + $author$project$Palette$title(
							$author$project$Keys$viewName(v))
					};
				},
				views),
			_Utils_ap(
				A2(
					$elm$core$List$map,
					function (r) {
						return {
							d1: $author$project$Palette$GoRepo(r),
							eA: '',
							bq: 'Repo: ' + r
						};
					},
					repos),
				_Utils_ap(
					_List_fromArray(
						[
							{
							d1: $author$project$Palette$Run($author$project$Keys$OpenSettings),
							eA: $author$project$Palette$keysOf($author$project$Keys$OpenSettings),
							bq: 'Settings'
						},
							{
							d1: $author$project$Palette$Run($author$project$Keys$OpenNotes),
							eA: $author$project$Palette$keysOf($author$project$Keys$OpenNotes),
							bq: 'Notifications'
						},
							{
							d1: $author$project$Palette$Run($author$project$Keys$PickTheme),
							eA: $author$project$Palette$keysOf($author$project$Keys$PickTheme),
							bq: 'Theme…'
						}
						]),
					A2(
						$elm$core$List$filterMap,
						function (_v0) {
							var path = _v0.a;
							var name = _v0.b;
							var a = _v0.c;
							return $author$project$Palette$covered(a) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(
								{
									d1: $author$project$Palette$Run(a),
									eA: $author$project$Palette$keyText(path),
									bq: name
								});
						},
						$author$project$Keys$leaves))));
	});
var $elm$core$String$filter = _String_filter;
var $author$project$Palette$inOrder = F2(
	function (want, text) {
		inOrder:
		while (true) {
			var _v0 = _Utils_Tuple2(want, text);
			if (!_v0.a.b) {
				return true;
			} else {
				if (!_v0.b.b) {
					return false;
				} else {
					var _v1 = _v0.a;
					var w = _v1.a;
					var ws = _v1.b;
					var _v2 = _v0.b;
					var t = _v2.a;
					var ts = _v2.b;
					if (_Utils_eq(w, t)) {
						var $temp$want = ws,
							$temp$text = ts;
						want = $temp$want;
						text = $temp$text;
						continue inOrder;
					} else {
						var $temp$want = want,
							$temp$text = ts;
						want = $temp$want;
						text = $temp$text;
						continue inOrder;
					}
				}
			}
		}
	});
var $elm$core$String$foldr = _String_foldr;
var $elm$core$String$toList = function (string) {
	return A3($elm$core$String$foldr, $elm$core$List$cons, _List_Nil, string);
};
var $author$project$Palette$filter = F2(
	function (query, es) {
		var want = $elm$core$String$toLower(
			A2(
				$elm$core$String$filter,
				function (c) {
					return c !== ' ';
				},
				query));
		var hay = function (e) {
			return $elm$core$String$toLower(
				A2(
					$elm$core$String$filter,
					function (c) {
						return c !== ' ';
					},
					e.bq));
		};
		return A2(
			$elm$core$List$sortBy,
			function (e) {
				return A2(
					$elm$core$String$contains,
					want,
					hay(e)) ? 0 : 1;
			},
			A2(
				$elm$core$List$filter,
				function (e) {
					return A2(
						$author$project$Palette$inOrder,
						$elm$core$String$toList(want),
						$elm$core$String$toList(
							hay(e)));
				},
				es));
	});
var $author$project$Keys$views = _List_fromArray(
	[1, 0, 4, 5, 6, 7, 3, 2, 12, 8, 10, 11, 9, 13, 14]);
var $author$project$Main$paletteHits = F2(
	function (model, p) {
		return A2(
			$author$project$Palette$filter,
			p.t,
			A2(
				$author$project$Palette$entries,
				$author$project$Keys$views,
				function () {
					var _v0 = model.V;
					if (_v0.$ === 2) {
						var rs = _v0.a;
						return A2(
							$elm$core$List$map,
							function ($) {
								return $.A;
							},
							rs);
					} else {
						return _List_Nil;
					}
				}()));
	});
var $author$project$Timeline$plan = F2(
	function (c, b) {
		return {
			X: A2(
				$elm$core$Maybe$withDefault,
				c.cc,
				A2($author$project$Timeline$endOf, c.aa, b)),
			bt: $author$project$Timeline$duration(b)
		};
	});
var $author$project$Main$RepoAdded = function (a) {
	return {$: 11, a: a};
};
var $author$project$Main$postRepo = function (dir) {
	return $elm$http$Http$post(
		{
			a$: $elm$http$Http$jsonBody(
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'dir',
							$elm$json$Json$Encode$string(
								$elm$core$String$trim(dir)))
						]))),
			j: A2(
				$author$project$Main$expectApi,
				$author$project$Main$RepoAdded,
				A2($elm$json$Json$Decode$field, 'name', $elm$json$Json$Decode$string)),
			l: '/api/repos'
		});
};
var $author$project$Keys$Cancel = {$: 2};
var $author$project$Keys$Run = function (a) {
	return {$: 0, a: a};
};
var $author$project$Keys$Wait = function (a) {
	return {$: 1, a: a};
};
var $author$project$Keys$bindingsAt = function (path) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (k, acc) {
				if (acc.$ === 1) {
					return $elm$core$Maybe$Nothing;
				} else {
					var bs = acc.a;
					var _v1 = A2(
						$elm$core$List$filter,
						function (b) {
							return _Utils_eq(b.at, k);
						},
						bs);
					if (_v1.b) {
						var entry = _v1.a.aH;
						if (entry.$ === 1) {
							var next = entry.a;
							return $elm$core$Maybe$Just(next);
						} else {
							return $elm$core$Maybe$Nothing;
						}
					} else {
						return $elm$core$Maybe$Nothing;
					}
				}
			}),
		$elm$core$Maybe$Just($author$project$Keys$root),
		path);
};
var $author$project$Keys$press = F2(
	function (pending, key) {
		var _v0 = _Utils_Tuple2(
			key,
			$author$project$Keys$bindingsAt(pending));
		_v0$0:
		while (true) {
			if (_v0.b.$ === 1) {
				if (_v0.a === 'Escape') {
					break _v0$0;
				} else {
					var _v1 = _v0.b;
					return $author$project$Keys$Cancel;
				}
			} else {
				if (_v0.a === 'Escape') {
					break _v0$0;
				} else {
					var bs = _v0.b.a;
					var _v2 = A2(
						$elm$core$List$filter,
						function (b) {
							return _Utils_eq(b.at, key);
						},
						bs);
					if (_v2.b) {
						var entry = _v2.a.aH;
						if (!entry.$) {
							var a = entry.a;
							return $author$project$Keys$Run(a);
						} else {
							return $author$project$Keys$Wait(
								_Utils_ap(
									pending,
									_List_fromArray(
										[key])));
						}
					} else {
						return $author$project$Keys$Cancel;
					}
				}
			}
		}
		return $author$project$Keys$Cancel;
	});
var $author$project$Theme$inOrder = F2(
	function (want, text) {
		inOrder:
		while (true) {
			var _v0 = _Utils_Tuple2(want, text);
			if (!_v0.a.b) {
				return true;
			} else {
				if (!_v0.b.b) {
					return false;
				} else {
					var _v1 = _v0.a;
					var w = _v1.a;
					var ws = _v1.b;
					var _v2 = _v0.b;
					var t = _v2.a;
					var ts = _v2.b;
					if (_Utils_eq(w, t)) {
						var $temp$want = ws,
							$temp$text = ts;
						want = $temp$want;
						text = $temp$text;
						continue inOrder;
					} else {
						var $temp$want = want,
							$temp$text = ts;
						want = $temp$want;
						text = $temp$text;
						continue inOrder;
					}
				}
			}
		}
	});
var $author$project$Theme$search = F2(
	function (query, schemes) {
		var want = $elm$core$String$toList(
			$elm$core$String$toLower(
				A2(
					$elm$core$String$filter,
					function (c) {
						return c !== ' ';
					},
					query)));
		return A2(
			$elm$core$List$map,
			$elm$core$Tuple$first,
			A2(
				$elm$core$List$filter,
				function (_v0) {
					var s = _v0.b;
					return A2(
						$author$project$Theme$inOrder,
						want,
						$elm$core$String$toList(
							$elm$core$String$toLower(
								_Utils_ap(
									s.A,
									_Utils_ap(s.fv, s.fh)))));
				},
				A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, schemes)));
	});
var $author$project$Main$previewTheme = F2(
	function (sel, model) {
		var _v0 = model.L;
		if (!_v0.$) {
			var p = _v0.a;
			var hits = A2($author$project$Theme$search, p.t, model.aS);
			var s = A3(
				$author$project$Main$clampInt,
				0,
				A2(
					$elm$core$Basics$max,
					0,
					$elm$core$List$length(hits) - 1),
				sel);
			return _Utils_update(
				model,
				{
					L: $elm$core$Maybe$Just(
						_Utils_update(
							p,
							{k: s})),
					ay: A2(
						$elm$core$Maybe$withDefault,
						p.bO,
						$elm$core$List$head(
							A2($elm$core$List$drop, s, hits)))
				});
		} else {
			return model;
		}
	});
var $author$project$Main$loadedBeads = function (model) {
	var _v0 = model.bD;
	if (_v0.$ === 2) {
		var bs = _v0.a;
		return bs;
	} else {
		return _List_Nil;
	}
};
var $elm$core$Result$toMaybe = function (result) {
	if (!result.$) {
		var v = result.a;
		return $elm$core$Maybe$Just(v);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Main$pushCol = F3(
	function (dx, b, model) {
		var beads = $author$project$Main$loadedBeads(model);
		var cols = function () {
			var _v2 = model.b;
			if (_v2 === 9) {
				return A2(
					$elm$core$Maybe$withDefault,
					_List_Nil,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							$elm$core$List$any(
								A2(
									$elm$core$Basics$composeR,
									function ($) {
										return $.bD;
									},
									$elm$core$List$any(
										function (x) {
											return _Utils_eq(x.bo, b.bo);
										}))),
							A2(
								$elm$core$List$map,
								$elm$core$Tuple$second,
								A2($author$project$Agile$matrixRows, model.D, beads)))));
			} else {
				return A2(
					$elm$core$Maybe$withDefault,
					_List_Nil,
					A3($author$project$Agile$columnsFor, model.D, model.b, beads));
			}
		}();
		var here = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v1) {
							var c = _v1.b;
							return A2(
								$elm$core$List$any,
								function (x) {
									return _Utils_eq(x.bo, b.bo);
								},
								c.bD);
						},
						A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, cols)))));
		var fields = A2(
			$elm$core$Maybe$andThen,
			A2(
				$elm$core$Basics$composeR,
				$elm$json$Json$Decode$decodeValue(
					$elm$json$Json$Decode$keyValuePairs($elm$json$Json$Decode$value)),
				$elm$core$Result$toMaybe),
			A2(
				$elm$core$Maybe$andThen,
				function ($) {
					return $.ai;
				},
				$elm$core$List$head(
					A2($elm$core$List$drop, here + dx, cols))));
		var _v0 = _Utils_Tuple3(
			fields,
			model.c,
			((here + dx) >= 0) && (_Utils_cmp(
				here + dx,
				$elm$core$List$length(cols)) < 0));
		if (((!_v0.a.$) && (!_v0.b.$)) && _v0.c) {
			var fs = _v0.a.a;
			var repo = _v0.b.a;
			return _Utils_Tuple2(
				model,
				A2(
					$author$project$Main$postOp,
					repo,
					A2(
						$elm$core$List$cons,
						_Utils_Tuple2(
							'id',
							$elm$json$Json$Encode$string(b.bo)),
						fs)));
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						g: $elm$core$Maybe$Just('no column that way')
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Types$statusLabel = function (s) {
	switch (s.$) {
		case 0:
			return 'open';
		case 1:
			return 'in_progress';
		case 2:
			return 'blocked';
		case 3:
			return 'deferred';
		case 4:
			return 'draft';
		case 5:
			return 'closed';
		case 6:
			return 'tombstone';
		case 7:
			return 'pinned';
		default:
			var o = s.a;
			return o;
	}
};
var $author$project$Board$core = _List_fromArray(
	[$author$project$Types$Open, $author$project$Types$InProgress, $author$project$Types$Blocked, $author$project$Types$Closed]);
var $author$project$Board$statusOrder = function (beads) {
	var present = A2(
		$elm$core$List$map,
		function ($) {
			return $.cn;
		},
		beads);
	var extra = A2(
		$elm$core$List$filter,
		function (s) {
			return !A2($elm$core$List$member, s, $author$project$Board$core);
		},
		present);
	return A2(
		$elm$core$List$sortBy,
		$author$project$Board$rank,
		A3(
			$elm$core$List$foldl,
			F2(
				function (s, acc) {
					return A2($elm$core$List$member, s, acc) ? acc : _Utils_ap(
						acc,
						_List_fromArray(
							[s]));
				}),
			_List_Nil,
			_Utils_ap($author$project$Board$core, extra)));
};
var $author$project$Main$pushStatus = F3(
	function (dx, b, model) {
		var cols = function () {
			var _v4 = model.bD;
			if (_v4.$ === 2) {
				var bs = _v4.a;
				return $author$project$Board$statusOrder(bs);
			} else {
				return _List_Nil;
			}
		}();
		var labels = A2($elm$core$List$map, $author$project$Types$statusLabel, cols);
		var i = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v3) {
							var l = _v3.b;
							return _Utils_eq(
								l,
								$author$project$Types$statusLabel(b.cn));
						},
						A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, labels)))));
		var j = A3(
			$author$project$Main$clampInt,
			0,
			$elm$core$List$length(cols) - 1,
			i + dx);
		var _v0 = $elm$core$List$head(
			A2($elm$core$List$drop, j, cols));
		if (!_v0.$) {
			var s = _v0.a;
			return _Utils_eq(j, i) ? _Utils_Tuple2(
				_Utils_update(
					model,
					{
						g: $elm$core$Maybe$Just(
							'already in the ' + (((dx < 0) ? 'first' : 'last') + ' column'))
					}),
				$elm$core$Platform$Cmd$none) : (_Utils_eq(s, $author$project$Types$Closed) ? A2(
				$author$project$Main$edit,
				model,
				function (_v1) {
					return _List_fromArray(
						[
							_Utils_Tuple2(
							'op',
							$elm$json$Json$Encode$string('close')),
							_Utils_Tuple2(
							'id',
							$elm$json$Json$Encode$string(b.bo))
						]);
				}) : A2(
				$author$project$Main$edit,
				model,
				function (_v2) {
					return _List_fromArray(
						[
							_Utils_Tuple2(
							'op',
							$elm$json$Json$Encode$string('setStatus')),
							_Utils_Tuple2(
							'id',
							$elm$json$Json$Encode$string(b.bo)),
							_Utils_Tuple2(
							'status',
							$elm$json$Json$Encode$string(
								$author$project$Types$statusLabel(s)))
						]);
				}));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$refresh = function (model) {
	var _v0 = model.c;
	if (_v0.$ === 1) {
		return $elm$core$Platform$Cmd$none;
	} else {
		var name = _v0.a;
		return $elm$core$Platform$Cmd$batch(
			A2(
				$elm$core$List$cons,
				$author$project$Main$getBeads(name),
				_Utils_ap(
					function () {
						var _v1 = model.v;
						if (!_v1.$) {
							var d = _v1.a;
							return _List_fromArray(
								[
									A2($author$project$Main$getBead, name, d.bo),
									A2($author$project$Main$getComments, name, d.bo)
								]);
						} else {
							return _List_Nil;
						}
					}(),
					_Utils_ap(
						(model.b === 2) ? _List_fromArray(
							[
								A2($author$project$Main$getGating, name, model.f)
							]) : _List_Nil,
						_Utils_ap(
							(model.b === 12) ? _List_fromArray(
								[
									$author$project$Main$getEdges(name),
									$author$project$Main$getAudit(name)
								]) : _List_Nil,
							_Utils_ap(
								((model.b === 11) || (model.b === 10)) ? _List_fromArray(
									[
										$author$project$Main$getTokens(name)
									]) : _List_Nil,
								_Utils_ap(
									(model.b === 10) ? _List_fromArray(
										[
											$author$project$Main$getMetrics(name)
										]) : _List_Nil,
									(model.b === 13) ? _List_fromArray(
										[
											$author$project$Main$getChat(name)
										]) : _List_Nil)))))));
	}
};
var $elm$core$Basics$round = _Basics_round;
var $author$project$Main$mapBeads = F2(
	function (f, l) {
		if (l.$ === 2) {
			var bs = l.a;
			return $author$project$Main$Ready(
				A2($elm$core$List$map, f, bs));
		} else {
			var other = l;
			return other;
		}
	});
var $author$project$Calendar$civil = function (days) {
	var z = days + 719468;
	var era = (((z >= 0) ? z : (z - 146096)) / 146097) | 0;
	var doe = z - (era * 146097);
	var yoe = ((((doe - ((doe / 1460) | 0)) + ((doe / 36524) | 0)) - ((doe / 146096) | 0)) / 365) | 0;
	var doy = doe - (((365 * yoe) + ((yoe / 4) | 0)) - ((yoe / 100) | 0));
	var mp = (((5 * doy) + 2) / 153) | 0;
	var m = (mp < 10) ? (mp + 3) : (mp - 9);
	var y = (yoe + (era * 400)) + ((m <= 2) ? 1 : 0);
	var d = (doy - ((((153 * mp) + 2) / 5) | 0)) + 1;
	return {bf: d, bN: m, bV: y};
};
var $elm$core$String$cons = _String_cons;
var $elm$core$String$fromChar = function (_char) {
	return A2($elm$core$String$cons, _char, '');
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $elm$core$String$padLeft = F3(
	function (n, _char, string) {
		return _Utils_ap(
			A2(
				$elm$core$String$repeat,
				n - $elm$core$String$length(string),
				$elm$core$String$fromChar(_char)),
			string);
	});
var $author$project$Calendar$pad = function (n) {
	return A3(
		$elm$core$String$padLeft,
		2,
		'0',
		$elm$core$String$fromInt(n));
};
var $author$project$Calendar$toIso = function (days) {
	var c = $author$project$Calendar$civil(days);
	return $elm$core$String$fromInt(c.bV) + ('-' + ($author$project$Calendar$pad(c.bN) + ('-' + $author$project$Calendar$pad(c.bf))));
};
var $author$project$Main$scheduleFields = F2(
	function (p, b) {
		return _List_fromArray(
			[
				_Utils_Tuple2(
				'op',
				$elm$json$Json$Encode$string('setSchedule')),
				_Utils_Tuple2(
				'id',
				$elm$json$Json$Encode$string(b.bo)),
				_Utils_Tuple2(
				'due',
				$elm$json$Json$Encode$string(
					$author$project$Calendar$toIso(p.bh))),
				_Utils_Tuple2(
				'days',
				$elm$json$Json$Encode$int(p.cL))
			]);
	});
var $author$project$Main$schedule = F3(
	function (model, b, p) {
		var _v0 = model.c;
		if (!_v0.$) {
			var repo = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bD: A2(
							$author$project$Main$mapBeads,
							function (x) {
								return _Utils_eq(x.bo, b.bo) ? _Utils_update(
									x,
									{
										bh: $author$project$Calendar$toIso(p.bh),
										cR: p.cL
									}) : x;
							},
							model.bD)
					}),
				A2(
					$author$project$Main$postOp,
					repo,
					A2($author$project$Main$scheduleFields, p, b)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Timeline$pad2 = function (n) {
	return A3(
		$elm$core$String$padLeft,
		2,
		'0',
		$elm$core$String$fromInt(n));
};
var $author$project$Timeline$clock = function (m) {
	var t = A2($elm$core$Basics$modBy, 1440, m);
	return $author$project$Timeline$pad2((t / 60) | 0) + (':' + $author$project$Timeline$pad2(
		A2($elm$core$Basics$modBy, 60, t)));
};
var $author$project$Timeline$isoUtc = F2(
	function (offset, local) {
		var utc = local - offset;
		return $author$project$Calendar$toIso((utc / 1440) | 0) + ('T' + ($author$project$Timeline$clock(utc) + ':00Z'));
	});
var $author$project$Main$scheduleExact = F3(
	function (model, b, p) {
		var _v0 = model.c;
		if (!_v0.$) {
			var repo = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bD: A2(
							$author$project$Main$mapBeads,
							function (x) {
								return _Utils_eq(x.bo, b.bo) ? _Utils_update(
									x,
									{
										bh: $author$project$Calendar$toIso((p.X / 1440) | 0),
										ee: $elm$core$Maybe$Just((p.X - model.aa) * 60000),
										cR: A2($elm$core$Basics$max, 1, ((p.bt + 1439) / 1440) | 0),
										eg: p.bt
									}) : x;
							},
							model.bD)
					}),
				A2(
					$author$project$Main$postOp,
					repo,
					_List_fromArray(
						[
							_Utils_Tuple2(
							'op',
							$elm$json$Json$Encode$string('setSchedule')),
							_Utils_Tuple2(
							'id',
							$elm$json$Json$Encode$string(b.bo)),
							_Utils_Tuple2(
							'due',
							$elm$json$Json$Encode$string(
								A2($author$project$Timeline$isoUtc, model.aa, p.X))),
							_Utils_Tuple2(
							'minutes',
							$elm$json$Json$Encode$int(p.bt))
						])));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$scrollPane = F2(
	function (id, dir) {
		return A2(
			$elm$core$Task$attempt,
			function (_v0) {
				return $author$project$Main$NoOp;
			},
			A2(
				$elm$core$Task$andThen,
				function (v) {
					return A3(
						$elm$browser$Browser$Dom$setViewportOf,
						id,
						v.x.aC,
						A2($elm$core$Basics$max, 0, v.x.af + ((dir * v.x.bm) / 2)));
				},
				$elm$browser$Browser$Dom$getViewportOf(id)));
	});
var $author$project$Main$scrollTimeline = function (days) {
	return A2(
		$elm$core$Task$attempt,
		function (_v0) {
			return $author$project$Main$NoOp;
		},
		A2(
			$elm$core$Task$andThen,
			function (v) {
				return A3(
					$elm$browser$Browser$Dom$setViewportOf,
					'wf',
					A2($elm$core$Basics$max, 0, v.x.aC + (days * $author$project$Main$cellW)),
					v.x.af);
			},
			$elm$browser$Browser$Dom$getViewportOf('wf')));
};
var $author$project$Nav$section = F3(
	function (dir, sel, secs) {
		var _v0 = A2(
			$elm$core$Maybe$andThen,
			function (id) {
				return A2(
					$elm$core$Maybe$map,
					function (i) {
						return _Utils_Tuple2(id, i);
					},
					A2($author$project$Nav$sectionOf, id, secs));
			},
			sel);
		if (_v0.$ === 1) {
			return A2($author$project$Nav$firstOf, 0, secs);
		} else {
			var _v1 = _v0.a;
			var id = _v1.a;
			var i = _v1.b;
			return (dir < 0) ? ((!_Utils_eq(
				A2($author$project$Nav$firstOf, i, secs),
				$elm$core$Maybe$Just(id))) ? A2($author$project$Nav$firstOf, i, secs) : A2(
				$author$project$Nav$firstOf,
				A2($elm$core$Basics$max, 0, i - 1),
				secs)) : A2(
				$author$project$Nav$firstOf,
				A2(
					$elm$core$Basics$min,
					$elm$core$List$length(secs) - 1,
					i + 1),
				secs);
		}
	});
var $author$project$Board$columns = function (beads) {
	return A2(
		$elm$core$List$map,
		function (s) {
			return _Utils_Tuple2(
				s,
				A2(
					$elm$core$List$filter,
					function (b) {
						return _Utils_eq(
							$author$project$Types$statusLabel(b.cn),
							$author$project$Types$statusLabel(s));
					},
					$author$project$Board$ordered(beads)));
		},
		$author$project$Board$statusOrder(beads));
};
var $author$project$Nav$sections = F3(
	function (boards, view, beads) {
		var flat = A3($author$project$Nav$order, boards, view, beads);
		var chunks = function (xs) {
			return $elm$core$List$isEmpty(xs) ? _List_Nil : A2(
				$elm$core$List$cons,
				A2($elm$core$List$take, 10, xs),
				chunks(
					A2($elm$core$List$drop, 10, xs)));
		};
		return A2(
			$elm$core$List$filter,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, $elm$core$List$isEmpty),
			function () {
				var _v0 = _Utils_Tuple2(
					A3($author$project$Agile$columnsFor, boards, view, beads),
					view);
				_v0$0:
				while (true) {
					switch (_v0.b) {
						case 0:
							if (!_v0.a.$) {
								break _v0$0;
							} else {
								var _v1 = _v0.b;
								return A2(
									$elm$core$List$map,
									$elm$core$Tuple$second,
									$author$project$Board$columns(beads));
							}
						case 4:
							if (!_v0.a.$) {
								break _v0$0;
							} else {
								var _v2 = _v0.b;
								return A2(
									$elm$core$List$map,
									function (g) {
										return _Utils_ap(
											A2(
												$elm$core$Maybe$withDefault,
												_List_Nil,
												A2($elm$core$Maybe$map, $elm$core$List$singleton, g.bI)),
											g.a0);
									},
									$author$project$Agile$epicGroups(beads));
							}
						case 9:
							if (!_v0.a.$) {
								break _v0$0;
							} else {
								var _v3 = _v0.b;
								return A2(
									$elm$core$List$map,
									A2(
										$elm$core$Basics$composeR,
										$elm$core$Tuple$second,
										$elm$core$List$concatMap(
											function ($) {
												return $.bD;
											})),
									A2($author$project$Agile$matrixRows, boards, beads));
							}
						default:
							if (!_v0.a.$) {
								break _v0$0;
							} else {
								return chunks(flat);
							}
					}
				}
				var cols = _v0.a.a;
				return A2(
					$elm$core$List$map,
					function ($) {
						return $.bD;
					},
					cols);
			}());
	});
var $author$project$Main$sectionsOf = function (model) {
	var _v0 = model.bD;
	if (_v0.$ === 2) {
		var bs = _v0.a;
		return A4(
			$author$project$Main$graphOr,
			A2(
				$elm$core$Basics$composeL,
				A2(
					$elm$core$Basics$composeL,
					$elm$core$List$map(
						$elm$core$List$map(
							function ($) {
								return $.bY;
							})),
					$author$project$Layout$columns),
				$author$project$Layout$nodes(bs)),
			A2($author$project$Nav$sections, model.D, model.b),
			model,
			bs);
	} else {
		return _List_Nil;
	}
};
var $elm$json$Json$Encode$bool = _Json_wrap;
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $author$project$Settings$encode = function (s) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'toasts',
				$elm$json$Json$Encode$bool(s.O)),
				_Utils_Tuple2(
				'desktop',
				$elm$json$Json$Encode$bool(s.b1)),
				_Utils_Tuple2(
				'desktopKinds',
				A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, s.ea)),
				_Utils_Tuple2(
				'tokenLimit',
				$elm$json$Json$Encode$int(s.by)),
				_Utils_Tuple2(
				'poll',
				$elm$json$Json$Encode$bool(s.e2))
			]));
};
var $author$project$Main$saveSettings = _Platform_outgoingPort('saveSettings', $elm$json$Json$Encode$string);
var $author$project$Main$setSettings = F2(
	function (s, model) {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{G: s}),
			$author$project$Main$saveSettings(
				A2(
					$elm$json$Json$Encode$encode,
					0,
					$author$project$Settings$encode(s))));
	});
var $author$project$Settings$Desktop = {$: 1};
var $author$project$Settings$Kind = function (a) {
	return {$: 2, a: a};
};
var $author$project$Settings$Limit = {$: 4};
var $author$project$Settings$Poll = {$: 3};
var $author$project$Settings$Toasts = {$: 0};
var $author$project$Settings$rows = _List_fromArray(
	[
		$author$project$Settings$Toasts,
		$author$project$Settings$Desktop,
		$author$project$Settings$Kind('ring-done'),
		$author$project$Settings$Kind('blocked'),
		$author$project$Settings$Kind('plan'),
		$author$project$Settings$Kind('report'),
		$author$project$Settings$Poll,
		$author$project$Settings$Limit
	]);
var $author$project$Main$askNotify = _Platform_outgoingPort(
	'askNotify',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Settings$toggle = F2(
	function (row, s) {
		switch (row.$) {
			case 0:
				return _Utils_update(
					s,
					{O: !s.O});
			case 1:
				return _Utils_update(
					s,
					{b1: !s.b1});
			case 2:
				var k = row.a;
				return A2($elm$core$List$member, k, s.ea) ? _Utils_update(
					s,
					{
						ea: A2(
							$elm$core$List$filter,
							$elm$core$Basics$neq(k),
							s.ea)
					}) : _Utils_update(
					s,
					{
						ea: _Utils_ap(
							s.ea,
							_List_fromArray(
								[k]))
					});
			case 3:
				return _Utils_update(
					s,
					{e2: !s.e2});
			default:
				return s;
		}
	});
var $author$project$Main$toggleRow = F2(
	function (i, model) {
		var _v0 = $elm$core$List$head(
			A2($elm$core$List$drop, i, $author$project$Settings$rows));
		if (!_v0.$) {
			if (_v0.a.$ === 4) {
				var _v1 = _v0.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							R: $elm$core$Maybe$Just(i)
						}),
					A2(
						$elm$core$Task$attempt,
						function (_v2) {
							return $author$project$Main$NoOp;
						},
						$elm$browser$Browser$Dom$focus('token-limit')));
			} else {
				var row = _v0.a;
				var s = A2($author$project$Settings$toggle, row, model.G);
				var _v3 = A2(
					$author$project$Main$setSettings,
					s,
					_Utils_update(
						model,
						{
							R: $elm$core$Maybe$Just(i)
						}));
				var m = _v3.a;
				var save = _v3.b;
				return _Utils_Tuple2(
					m,
					(_Utils_eq(row, $author$project$Settings$Desktop) && s.b1) ? $elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								save,
								$author$project$Main$askNotify(0)
							])) : save);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$settingsKey = F2(
	function (k, model) {
		var i = A2($elm$core$Maybe$withDefault, 0, model.R);
		var go = function (d) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						R: $elm$core$Maybe$Just(
							A3(
								$author$project$Main$clampInt,
								0,
								$elm$core$List$length($author$project$Settings$rows) - 1,
								i + d))
					}),
				$elm$core$Platform$Cmd$none);
		};
		switch (k) {
			case 'Escape':
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{R: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
			case 'j':
				return go(1);
			case 'ArrowDown':
				return go(1);
			case 'k':
				return go(-1);
			case 'ArrowUp':
				return go(-1);
			case ' ':
				return A2($author$project$Main$toggleRow, i, model);
			default:
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Timeline$slide = F4(
	function (cell, delta, c, b) {
		var p = A2($author$project$Timeline$plan, c, b);
		return _Utils_update(
			p,
			{X: p.X + (delta * cell)});
	});
var $author$project$Main$sponsorUrl = 'https://github.com/sponsors/vic';
var $author$project$Nav$sideways = F4(
	function (dx, c, r, cols) {
		sideways:
		while (true) {
			var _v0 = A2($author$project$Nav$at, c + dx, cols);
			if (_v0.$ === 1) {
				return $elm$core$Maybe$Nothing;
			} else {
				if (!_v0.a.b) {
					var $temp$dx = dx,
						$temp$c = c + dx,
						$temp$r = r,
						$temp$cols = cols;
					dx = $temp$dx;
					c = $temp$c;
					r = $temp$r;
					cols = $temp$cols;
					continue sideways;
				} else {
					var col = _v0.a;
					return A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bo;
						},
						A2(
							$author$project$Nav$at,
							A2(
								$elm$core$Basics$min,
								r,
								$elm$core$List$length(col) - 1),
							col));
				}
			}
		}
	});
var $author$project$Nav$kanban = F3(
	function (dir, id, cols) {
		var pos = $elm$core$List$head(
			A2(
				$elm$core$List$filterMap,
				$elm$core$Basics$identity,
				A2(
					$elm$core$List$indexedMap,
					F2(
						function (c, col) {
							return A2(
								$elm$core$Maybe$map,
								function (r) {
									return _Utils_Tuple2(c, r);
								},
								A2($author$project$Nav$index, id, col));
						}),
					cols)));
		if (pos.$ === 1) {
			return $elm$core$Maybe$Just(id);
		} else {
			var _v1 = pos.a;
			var c = _v1.a;
			var r = _v1.b;
			switch (dir) {
				case 2:
					return A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bo;
						},
						A2(
							$author$project$Nav$at,
							A2($elm$core$Basics$max, 0, r - 1),
							A2(
								$elm$core$Maybe$withDefault,
								_List_Nil,
								A2($author$project$Nav$at, c, cols))));
				case 3:
					var col = A2(
						$elm$core$Maybe$withDefault,
						_List_Nil,
						A2($author$project$Nav$at, c, cols));
					return A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.bo;
						},
						A2(
							$author$project$Nav$at,
							A2(
								$elm$core$Basics$min,
								$elm$core$List$length(col) - 1,
								r + 1),
							col));
				case 0:
					return $elm$core$Maybe$Just(
						A2(
							$elm$core$Maybe$withDefault,
							id,
							A4($author$project$Nav$sideways, -1, c, r, cols)));
				default:
					return $elm$core$Maybe$Just(
						A2(
							$elm$core$Maybe$withDefault,
							id,
							A4($author$project$Nav$sideways, 1, c, r, cols)));
			}
		}
	});
var $author$project$Nav$step = F5(
	function (boards, view, dir, sel, beads) {
		var _v0 = _Utils_Tuple2(
			sel,
			A3($author$project$Agile$columnsFor, boards, view, beads));
		if ((!_v0.a.$) && (!_v0.b.$)) {
			var id = _v0.a.a;
			var cols = _v0.b.a;
			return A2(
				$elm$core$List$any,
				A2(
					$elm$core$Basics$composeL,
					$elm$core$List$any(
						function (b) {
							return _Utils_eq(b.bo, id);
						}),
					function ($) {
						return $.bD;
					}),
				cols) ? A3(
				$author$project$Nav$kanban,
				dir,
				id,
				A2(
					$elm$core$List$map,
					function ($) {
						return $.bD;
					},
					cols)) : A3(
				$author$project$Nav$linear,
				dir,
				sel,
				A3($author$project$Nav$order, boards, view, beads));
		} else {
			return A3(
				$author$project$Nav$linear,
				dir,
				sel,
				A3($author$project$Nav$order, boards, view, beads));
		}
	});
var $author$project$Main$viewOrder = $author$project$Keys$views;
var $author$project$Main$stepView = F2(
	function (d, v) {
		var i = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v0) {
							var x = _v0.b;
							return _Utils_eq(x, v);
						},
						A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, $author$project$Main$viewOrder)))));
		return A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$head(
				A2(
					$elm$core$List$drop,
					A2(
						$elm$core$Basics$modBy,
						$elm$core$List$length($author$project$Main$viewOrder),
						i + d),
					$author$project$Main$viewOrder)));
	});
var $author$project$Calendar$fromYmd = F3(
	function (y0, m, d) {
		var y = (m <= 2) ? (y0 - 1) : y0;
		var era = (((y >= 0) ? y : (y - 399)) / 400) | 0;
		var yoe = y - (era * 400);
		var doy = (((((153 * ((m > 2) ? (m - 3) : (m + 9))) + 2) / 5) | 0) + d) - 1;
		var doe = (((yoe * 365) + ((yoe / 4) | 0)) - ((yoe / 100) | 0)) + doy;
		return ((era * 146097) + doe) - 719468;
	});
var $author$project$Calendar$fromIso = function (s) {
	var _v0 = A2(
		$elm$core$List$map,
		$elm$core$String$toInt,
		A2($elm$core$String$split, '-', s));
	if ((((((_v0.b && (!_v0.a.$)) && _v0.b.b) && (!_v0.b.a.$)) && _v0.b.b.b) && (!_v0.b.b.a.$)) && (!_v0.b.b.b.b)) {
		var y = _v0.a.a;
		var _v1 = _v0.b;
		var m = _v1.a.a;
		var _v2 = _v1.b;
		var d = _v2.a.a;
		if ((m >= 1) && ((m <= 12) && (d >= 1))) {
			var n = A3($author$project$Calendar$fromYmd, y, m, d);
			return _Utils_eq(
				$author$project$Calendar$civil(n),
				{bf: d, bN: m, bV: y}) ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
		} else {
			return $elm$core$Maybe$Nothing;
		}
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Schedule$dueDay = function (b) {
	return $author$project$Calendar$fromIso(b.bh);
};
var $author$project$Schedule$width = function (b) {
	return A2($elm$core$Basics$max, 1, b.cR);
};
var $author$project$Schedule$plan = F2(
	function (today, b) {
		return {
			cL: $author$project$Schedule$width(b),
			bh: A2(
				$elm$core$Maybe$withDefault,
				today,
				$author$project$Schedule$dueDay(b))
		};
	});
var $author$project$Schedule$stretch = F3(
	function (today, delta, b) {
		var p = A2($author$project$Schedule$plan, today, b);
		var days = A2($elm$core$Basics$max, 1, p.cL + delta);
		return {cL: days, bh: p.bh + (days - p.cL)};
	});
var $author$project$Timeline$stretch = F4(
	function (cell, delta, c, b) {
		var p = A2($author$project$Timeline$plan, c, b);
		var minutes = A2($elm$core$Basics$max, cell, p.bt + (delta * cell));
		return {X: p.X + (minutes - p.bt), bt: minutes};
	});
var $elm$core$List$sum = function (numbers) {
	return A3($elm$core$List$foldl, $elm$core$Basics$add, 0, numbers);
};
var $author$project$Main$toLoaded = function (r) {
	if (!r.$) {
		var v = r.a;
		return $author$project$Main$Ready(v);
	} else {
		var e = r.a;
		return $author$project$Main$Failed(
			$author$project$Main$httpError(e));
	}
};
var $author$project$Main$toLoaded404 = function (r) {
	if (((r.$ === 1) && (r.a.$ === 3)) && (r.a.a === 404)) {
		return $author$project$Main$Failed('not available on this gebed');
	} else {
		return $author$project$Main$toLoaded(r);
	}
};
var $author$project$Main$toggle = F2(
	function (x, xs) {
		return A2($elm$core$List$member, x, xs) ? A2(
			$elm$core$List$filter,
			$elm$core$Basics$neq(x),
			xs) : A2($elm$core$List$cons, x, xs);
	});
var $author$project$Main$withDetail = F3(
	function (id, f, model) {
		var _v0 = model.v;
		if (!_v0.$) {
			var d = _v0.a;
			return _Utils_eq(d.bo, id) ? _Utils_update(
				model,
				{
					v: $elm$core$Maybe$Just(
						f(d))
				}) : model;
		} else {
			return model;
		}
	});
var $author$project$Main$zoomBy = F2(
	function (d, model) {
		if (model.b !== 3) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						g: $elm$core$Maybe$Just('zoom works on the waterfall: SPC v w')
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			var z = A3(
				$author$project$Main$clampInt,
				0,
				$elm$core$List$length($author$project$Timeline$zooms) - 1,
				model.aD + d);
			var focus = function () {
				var _v0 = $author$project$Main$selected(model);
				if (!_v0.$) {
					var b = _v0.a;
					return A2(
						$author$project$Timeline$plan,
						$author$project$Main$clockOf(model),
						b).X;
				} else {
					return model.K;
				}
			}();
			var next = _Utils_update(
				model,
				{
					g: $elm$core$Maybe$Just(
						'timeline zoom: ' + $author$project$Timeline$zoomAt(z).A),
					bk: $elm$core$Maybe$Just(focus),
					aD: z
				});
			return _Utils_Tuple2(
				next,
				$author$project$Main$focusScroll(next));
		}
	});
var $author$project$Main$run = F2(
	function (action, model) {
		run:
		while (true) {
			switch (action.$) {
				case 0:
					var dir = action.a;
					var _v32 = _Utils_Tuple2(model.b, dir);
					_v32$2:
					while (true) {
						if (_v32.a === 3) {
							switch (_v32.b) {
								case 0:
									var _v33 = _v32.a;
									var _v34 = _v32.b;
									return _Utils_Tuple2(
										model,
										$author$project$Main$scrollTimeline(-7));
								case 1:
									var _v35 = _v32.a;
									var _v36 = _v32.b;
									return _Utils_Tuple2(
										model,
										$author$project$Main$scrollTimeline(7));
								default:
									break _v32$2;
							}
						} else {
							break _v32$2;
						}
					}
					var _v37 = model.bD;
					if (_v37.$ === 2) {
						var bs = _v37.a;
						var next = _Utils_update(
							model,
							{
								F: A4(
									$author$project$Main$graphOr,
									A2(
										$elm$core$Basics$composeL,
										A2(
											$elm$core$Basics$composeL,
											A2(
												$author$project$Nav$linear,
												dir,
												A2(
													$elm$core$Maybe$map,
													function ($) {
														return $.bo;
													},
													$author$project$Main$selected(model))),
											$elm$core$List$map(
												function ($) {
													return $.bY;
												})),
										$author$project$Layout$nodes(bs)),
									A4(
										$author$project$Nav$step,
										model.D,
										model.b,
										dir,
										A2(
											$elm$core$Maybe$map,
											function ($) {
												return $.bo;
											},
											$author$project$Main$selected(model))),
									model,
									bs)
							});
						var _v38 = _Utils_Tuple2(model.v, next.F);
						if ((!_v38.a.$) && (!_v38.b.$)) {
							var id = _v38.b.a;
							return A2($author$project$Main$openDetail, id, next);
						} else {
							return _Utils_Tuple2(
								next,
								$author$project$Main$reveal(next.b));
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 1:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								F: A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.bo;
									},
									$elm$core$List$head(
										$author$project$Main$visible(model)))
							}),
						$author$project$Main$reveal(model.b));
				case 2:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								F: A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.bo;
									},
									$elm$core$List$head(
										$elm$core$List$reverse(
											$author$project$Main$visible(model))))
							}),
						$author$project$Main$reveal(model.b));
				case 3:
					var dx = action.a;
					var _v39 = _Utils_Tuple2(
						model.b,
						$author$project$Main$target(model));
					if (!_v39.b.$) {
						switch (_v39.a) {
							case 3:
								var _v40 = _v39.a;
								var b = _v39.b.a;
								return A3(
									$author$project$Main$scheduleExact,
									model,
									b,
									A4(
										$author$project$Timeline$slide,
										$author$project$Main$cellMinutes(model),
										dx,
										$author$project$Main$clockOf(model),
										b));
							case 7:
								var _v41 = _v39.a;
								var b = _v39.b.a;
								return A3($author$project$Main$pushCol, dx, b, model);
							case 9:
								var _v42 = _v39.a;
								var b = _v39.b.a;
								return A3($author$project$Main$pushCol, dx, b, model);
							case 1:
								var _v43 = _v39.a;
								var b = _v39.b.a;
								return A3($author$project$Main$pushCol, dx, b, model);
							case 6:
								var _v44 = _v39.a;
								var b = _v39.b.a;
								return A3($author$project$Main$pushCol, dx, b, model);
							case 5:
								var _v45 = _v39.a;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											g: $elm$core$Maybe$Just('the epic is a tag: SPC e e adds it, SPC e x removes it')
										}),
									$elm$core$Platform$Cmd$none);
							case 4:
								var _v46 = _v39.a;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											g: $elm$core$Maybe$Just('the epic is a tag: SPC e e adds it, SPC e x removes it')
										}),
									$elm$core$Platform$Cmd$none);
							default:
								var b = _v39.b.a;
								return A3($author$project$Main$pushStatus, dx, b, model);
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 4:
					var dy = action.a;
					var _v47 = $author$project$Main$target(model);
					if (!_v47.$) {
						var b = _v47.a;
						var p = A3($author$project$Main$clampInt, 0, 4, b.e3 + dy);
						return _Utils_eq(p, b.e3) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'already P' + $elm$core$String$fromInt(p))
								}),
							$elm$core$Platform$Cmd$none) : A2(
							$author$project$Main$edit,
							model,
							function (_v48) {
								return _List_fromArray(
									[
										_Utils_Tuple2(
										'op',
										$elm$json$Json$Encode$string('setPriority')),
										_Utils_Tuple2(
										'id',
										$elm$json$Json$Encode$string(b.bo)),
										_Utils_Tuple2(
										'priority',
										$elm$json$Json$Encode$int(p))
									]);
							});
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 5:
					var d = action.a;
					var _v49 = _Utils_Tuple2(
						model.b,
						$author$project$Main$target(model));
					_v49$2:
					while (true) {
						if (!_v49.b.$) {
							switch (_v49.a) {
								case 9:
									var _v50 = _v49.a;
									var b = _v49.b.a;
									return A3(
										$author$project$Main$schedule,
										model,
										b,
										A3($author$project$Schedule$stretch, model.az, d, b));
								case 3:
									var _v51 = _v49.a;
									var b = _v49.b.a;
									return A3(
										$author$project$Main$scheduleExact,
										model,
										b,
										A4(
											$author$project$Timeline$stretch,
											$author$project$Main$cellMinutes(model),
											d,
											$author$project$Main$clockOf(model),
											b));
								default:
									break _v49$2;
							}
						} else {
							break _v49$2;
						}
					}
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								g: $elm$core$Maybe$Just('< and > resize a task on the waterfall (SPC v w)')
							}),
						$elm$core$Platform$Cmd$none);
				case 6:
					var fuzzy = action.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								r: $elm$core$Maybe$Just(
									{bl: fuzzy, as: _List_Nil, aL: '', t: '', k: 0}),
								w: _List_Nil
							}),
						$author$project$Main$focusFinder);
				case 7:
					var d = action.a;
					return A2($author$project$Main$stepRepo, d, model);
				case 8:
					var d = action.a;
					var $temp$action = $author$project$Keys$Show(
						A2($author$project$Main$stepView, d, model.b)),
						$temp$model = model;
					action = $temp$action;
					model = $temp$model;
					continue run;
				case 9:
					var d = action.a;
					return A2(
						$author$project$Main$moveTo,
						A3(
							$author$project$Nav$section,
							d,
							A2(
								$elm$core$Maybe$map,
								function ($) {
									return $.bo;
								},
								$author$project$Main$selected(model)),
							$author$project$Main$sectionsOf(model)),
						model);
				case 10:
					var d = action.a;
					return A2(
						$author$project$Main$moveTo,
						A3(
							$author$project$Nav$edge,
							d,
							A2(
								$elm$core$Maybe$map,
								function ($) {
									return $.bo;
								},
								$author$project$Main$selected(model)),
							$author$project$Main$sectionsOf(model)),
						model);
				case 11:
					var place = action.a;
					return _Utils_Tuple2(
						model,
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									A2($author$project$Main$alignSelection, model.b, place),
									(model.b === 3) ? $author$project$Main$focusScroll(model) : $elm$core$Platform$Cmd$none
								])));
				case 12:
					var d = action.a;
					return A2($author$project$Main$zoomBy, d, model);
				case 13:
					return A2($author$project$Main$zoomBy, 0 - model.aD, model);
				case 15:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{aZ: true, w: _List_Nil}),
						$elm$core$Platform$Cmd$none);
				case 16:
					return _Utils_Tuple2(
						model,
						$author$project$Main$openUrl($author$project$Main$sponsorUrl));
				case 14:
					var dir = action.a;
					return _Utils_Tuple2(
						model,
						A2(
							$author$project$Main$scrollPane,
							(!_Utils_eq(model.v, $elm$core$Maybe$Nothing)) ? 'detail' : 'main',
							dir));
				case 17:
					var v = action.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{b: v}),
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									function () {
									var _v52 = _Utils_Tuple2(v, model.c);
									_v52$6:
									while (true) {
										switch (_v52.a) {
											case 2:
												if (!_v52.b.$) {
													var _v53 = _v52.a;
													var name = _v52.b.a;
													return A2($author$project$Main$getGating, name, model.f);
												} else {
													break _v52$6;
												}
											case 12:
												if (!_v52.b.$) {
													var _v54 = _v52.a;
													var name = _v52.b.a;
													return $elm$core$Platform$Cmd$batch(
														_List_fromArray(
															[
																$author$project$Main$getEdges(name),
																$author$project$Main$getAudit(name)
															]));
												} else {
													break _v52$6;
												}
											case 11:
												if (!_v52.b.$) {
													var _v55 = _v52.a;
													var name = _v52.b.a;
													return $author$project$Main$getTokens(name);
												} else {
													break _v52$6;
												}
											case 10:
												if (!_v52.b.$) {
													var _v56 = _v52.a;
													var name = _v52.b.a;
													return $elm$core$Platform$Cmd$batch(
														_List_fromArray(
															[
																$author$project$Main$getMetrics(name),
																$author$project$Main$getTokens(name)
															]));
												} else {
													break _v52$6;
												}
											case 13:
												if (!_v52.b.$) {
													var _v57 = _v52.a;
													var name = _v52.b.a;
													return $author$project$Main$getChat(name);
												} else {
													break _v52$6;
												}
											case 14:
												var _v58 = _v52.a;
												return $author$project$Main$getLanes;
											default:
												break _v52$6;
										}
									}
									return $elm$core$Platform$Cmd$none;
								}(),
									$author$project$Main$reveal(v)
								])));
				case 18:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								w: _List_Nil,
								L: $elm$core$Maybe$Just(
									{bO: model.ay, t: '', k: 0})
							}),
						$author$project$Main$focusThemePicker);
				case 19:
					return _Utils_Tuple2(
						model,
						$author$project$Main$refresh(model));
				case 27:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								C: $elm$core$Maybe$Just(
									{t: '', k: 0}),
								w: _List_Nil
							}),
						A2(
							$elm$core$Task$attempt,
							function (_v59) {
								return $author$project$Main$NoOp;
							},
							$elm$browser$Browser$Dom$focus('palette')));
				case 28:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								w: _List_Nil,
								R: $elm$core$Maybe$Just(0)
							}),
						$elm$core$Platform$Cmd$none);
				case 29:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{ak: !model.ak, w: _List_Nil, aV: 0}),
						$elm$core$Platform$Cmd$none);
				case 20:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{ar: !model.ar}),
						$elm$core$Platform$Cmd$none);
				case 21:
					var _v60 = _Utils_Tuple2(
						$author$project$Main$selected(model),
						model.c);
					if ((!_v60.a.$) && (!_v60.b.$)) {
						var b = _v60.a.a;
						var repo = _v60.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									v: $elm$core$Maybe$Just(
										{
											bY: $author$project$Main$Ready(b),
											bd: $author$project$Main$Loading,
											bo: b.bo
										})
								}),
							$elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[
										A2($author$project$Main$getBead, repo, b.bo),
										A2($author$project$Main$getComments, repo, b.bo)
									])));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 22:
					switch (action.a) {
						case 5:
							var _v61 = action.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										m: $elm$core$Maybe$Just(
											{eB: 5, f: '', aR: ''})
									}),
								$author$project$Main$focusComposer);
						case 0:
							var _v62 = action.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										m: $elm$core$Maybe$Just(
											{eB: 0, f: '', aR: ''})
									}),
								$author$project$Main$focusComposer);
						case 6:
							var _v63 = action.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										m: $elm$core$Maybe$Just(
											{eB: 6, f: '', aR: ''})
									}),
								$author$project$Main$focusComposer);
						default:
							var kind = action.a;
							var _v64 = $author$project$Main$target(model);
							if (!_v64.$) {
								var b = _v64.a;
								var start = function () {
									switch (kind) {
										case 2:
											return $elm$core$String$isEmpty(b.a_) ? '' : ('@' + (b.a_ + ' '));
										case 3:
											return b.W;
										default:
											return '';
									}
								}();
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											m: $elm$core$Maybe$Just(
												{eB: kind, f: b.bo, aR: start})
										}),
									$elm$core$Platform$Cmd$batch(
										_List_fromArray(
											[$author$project$Main$focusComposer, $author$project$Main$getSessions])));
							} else {
								return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
							}
					}
				case 23:
					if (action.a === 'closed') {
						return A2(
							$author$project$Main$edit,
							model,
							function (b) {
								return _List_fromArray(
									[
										_Utils_Tuple2(
										'op',
										$elm$json$Json$Encode$string('close')),
										_Utils_Tuple2(
										'id',
										$elm$json$Json$Encode$string(b.bo))
									]);
							});
					} else {
						var s = action.a;
						return A2(
							$author$project$Main$edit,
							model,
							function (b) {
								return _List_fromArray(
									[
										_Utils_Tuple2(
										'op',
										$elm$json$Json$Encode$string('setStatus')),
										_Utils_Tuple2(
										'id',
										$elm$json$Json$Encode$string(b.bo)),
										_Utils_Tuple2(
										'status',
										$elm$json$Json$Encode$string(s))
									]);
							});
					}
				case 24:
					var n = action.a;
					return A2(
						$author$project$Main$edit,
						model,
						function (b) {
							return _List_fromArray(
								[
									_Utils_Tuple2(
									'op',
									$elm$json$Json$Encode$string('setPriority')),
									_Utils_Tuple2(
									'id',
									$elm$json$Json$Encode$string(b.bo)),
									_Utils_Tuple2(
									'priority',
									$elm$json$Json$Encode$int(n))
								]);
						});
				case 25:
					return A2(
						$author$project$Main$edit,
						model,
						function (b) {
							return _List_fromArray(
								[
									_Utils_Tuple2(
									'op',
									$elm$json$Json$Encode$string('reopen')),
									_Utils_Tuple2(
									'id',
									$elm$json$Json$Encode$string(b.bo))
								]);
						});
				default:
					var t = function () {
						var _v66 = A2(
							$elm$core$Maybe$map,
							function ($) {
								return $.bo;
							},
							$author$project$Main$selected(model));
						if (!_v66.$) {
							var id = _v66.a;
							return _Utils_eq(
								model.f,
								$elm$core$Maybe$Just(id)) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(id);
						} else {
							return $elm$core$Maybe$Nothing;
						}
					}();
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{f: t, b: 2}),
						A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Platform$Cmd$none,
							A2(
								$elm$core$Maybe$map,
								function (n) {
									return A2($author$project$Main$getGating, n, t);
								},
								model.c)));
			}
		}
	});
var $author$project$Main$runEntry = F2(
	function (entry, model) {
		var _v30 = A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.d1;
			},
			entry);
		if (!_v30.$) {
			if (!_v30.a.$) {
				var a = _v30.a.a;
				return A2(
					$author$project$Main$run,
					a,
					_Utils_update(
						model,
						{C: $elm$core$Maybe$Nothing}));
			} else {
				var r = _v30.a.a;
				return A2(
					$author$project$Main$update,
					$author$project$Main$Pick(r),
					_Utils_update(
						model,
						{C: $elm$core$Maybe$Nothing}));
			}
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{C: $elm$core$Maybe$Nothing}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$stepRepo = F2(
	function (d, model) {
		var _v27 = model.V;
		if (_v27.$ === 2) {
			var rs = _v27.a;
			var names = A2(
				$elm$core$List$map,
				function ($) {
					return $.A;
				},
				rs);
			var i = A2(
				$elm$core$Maybe$withDefault,
				0,
				A2(
					$elm$core$Maybe$map,
					$elm$core$Tuple$first,
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (_v29) {
								var n = _v29.b;
								return _Utils_eq(
									$elm$core$Maybe$Just(n),
									model.c);
							},
							A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, names)))));
			var _v28 = $elm$core$List$head(
				A2(
					$elm$core$List$drop,
					A2(
						$elm$core$Basics$modBy,
						A2(
							$elm$core$Basics$max,
							1,
							$elm$core$List$length(names)),
						i + d),
					names));
			if (!_v28.$) {
				var name = _v28.a;
				return A2(
					$author$project$Main$update,
					$author$project$Main$Pick(name),
					model);
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Main$update = F2(
	function (msg, model) {
		update:
		while (true) {
			switch (msg.$) {
				case 48:
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				case 49:
					var a = msg.a;
					return A2($author$project$Main$run, a, model);
				case 65:
					return A2($author$project$Main$run, $author$project$Keys$OpenPalette, model);
				case 50:
					var repo = msg.a;
					var id = msg.b;
					return A2(
						$author$project$Main$openHit,
						{cT: '', bo: id, ch: repo, dw: '', cn: '', W: ''},
						_Utils_update(
							model,
							{r: $elm$core$Maybe$Nothing, ak: false}));
				case 51:
					if (msg.a.$ === 1) {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var feed = msg.a.a;
						return model.bS ? A2(
							$author$project$Main$absorb,
							A2(
								$elm$core$List$filter,
								function (e) {
									return _Utils_cmp(e.ad, model.ad) > 0;
								},
								feed.ek),
							_Utils_update(
								model,
								{ad: feed.ad})) : _Utils_Tuple2(
							_Utils_update(
								model,
								{bS: true, ad: feed.ad}),
							$elm$core$Platform$Cmd$none);
					}
				case 52:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								O: A2(
									$elm$core$List$filter,
									function (t) {
										return t.aY < 6;
									},
									A2(
										$elm$core$List$map,
										function (t) {
											return _Utils_update(
												t,
												{aY: t.aY + 1});
										},
										model.O))
							}),
						$elm$core$Platform$Cmd$none);
				case 53:
					return _Utils_Tuple2(
						model,
						function () {
							var _v1 = model.c;
							if (!_v1.$) {
								var name = _v1.a;
								return $author$project$Main$getDayTokens(name);
							} else {
								return $elm$core$Platform$Cmd$none;
							}
						}());
				case 54:
					if (!msg.b.$) {
						var name = msg.a;
						var t = msg.b.a;
						if (!_Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name))) {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						} else {
							var total = $elm$core$List$sum(
								A2(
									$elm$core$List$map,
									function ($) {
										return $.dG;
									},
									A2(
										$elm$core$List$filter,
										function (d) {
											return _Utils_eq(
												d.bf,
												$author$project$Calendar$toIso(model.az));
										},
										t.dZ)));
							var note = 'Tokens today: ' + ($elm$core$String$fromInt(total) + (' of limit ' + $elm$core$String$fromInt(model.G.by)));
							var toast = {
								aY: 0,
								ah: {cs: '', cw: '', bY: '', ew: true, eB: 'tokens', ch: name, ad: 0, aR: note, W: ''}
							};
							var hit = A3($author$project$Notes$crossed, model.G.by, model.bg, total);
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										bg: $elm$core$Maybe$Just(total),
										O: (hit && model.G.O) ? A2(
											$elm$core$List$take,
											4,
											A2($elm$core$List$cons, toast, model.O)) : model.O
									}),
								(hit && model.G.b1) ? $author$project$Main$notify(
									{a$: note, W: 'Tokens today'}) : $elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 55:
					var name = msg.a;
					var result = msg.b;
					return _Utils_eq(
						model.c,
						$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bc: $author$project$Main$toLoaded404(result)
							}),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				case 56:
					var result = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bL: $author$project$Main$toLoaded404(result)
							}),
						$elm$core$Platform$Cmd$none);
				case 57:
					var i = msg.a;
					return A2($author$project$Main$toggleRow, i, model);
				case 58:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{R: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				case 59:
					var s = msg.a;
					var st = model.G;
					return A2(
						$author$project$Main$setSettings,
						_Utils_update(
							st,
							{
								by: A2(
									$elm$core$Basics$max,
									0,
									A2(
										$elm$core$Maybe$withDefault,
										0,
										$elm$core$String$toInt(s)))
							}),
						model);
				case 60:
					var q = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								C: A2(
									$elm$core$Maybe$map,
									function (p) {
										return _Utils_update(
											p,
											{t: q, k: 0});
									},
									model.C)
							}),
						A4($author$project$Main$showIn, 'pal-hits', 0, false, 'pal-sel'));
				case 61:
					var d = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								C: A2(
									$elm$core$Maybe$map,
									function (p) {
										return _Utils_update(
											p,
											{
												k: A3(
													$author$project$Main$clampInt,
													0,
													$elm$core$List$length(
														A2($author$project$Main$paletteHits, model, p)) - 1,
													p.k + d)
											});
									},
									model.C)
							}),
						A4($author$project$Main$showIn, 'pal-hits', 0, false, 'pal-sel'));
				case 62:
					var _v2 = model.C;
					if (!_v2.$) {
						var p = _v2.a;
						return A2(
							$author$project$Main$runEntry,
							$elm$core$List$head(
								A2(
									$elm$core$List$drop,
									p.k,
									A2($author$project$Main$paletteHits, model, p))),
							model);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 63:
					var i = msg.a;
					var _v3 = model.C;
					if (!_v3.$) {
						var p = _v3.a;
						return A2(
							$author$project$Main$runEntry,
							$elm$core$List$head(
								A2(
									$elm$core$List$drop,
									i,
									A2($author$project$Main$paletteHits, model, p))),
							model);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 64:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{C: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				case 35:
					var q = msg.a;
					var _v4 = model.r;
					if (!_v4.$) {
						var f = _v4.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									r: $elm$core$Maybe$Just(
										_Utils_update(
											f,
											{aL: 'searching…', t: q, k: 0}))
								}),
							$elm$core$String$isEmpty(
								$elm$core$String$trim(q)) ? $elm$core$Platform$Cmd$none : A2($author$project$Main$getHits, q, f.bl));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 36:
					var q = msg.a;
					var fuzzy = msg.b;
					var result = msg.c;
					var _v5 = model.r;
					if (!_v5.$) {
						var f = _v5.a;
						if ((!_Utils_eq(f.t, q)) || (!_Utils_eq(f.bl, fuzzy))) {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						} else {
							if (!result.$) {
								var hs = result.a;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											r: $elm$core$Maybe$Just(
												_Utils_update(
													f,
													{as: hs, aL: 'nothing found'}))
										}),
									$elm$core$Platform$Cmd$none);
							} else {
								var e = result.a;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											r: $elm$core$Maybe$Just(
												_Utils_update(
													f,
													{
														as: _List_Nil,
														aL: 'search failed: ' + $author$project$Main$httpError(e)
													}))
										}),
									$elm$core$Platform$Cmd$none);
							}
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 37:
					var d = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								r: A2(
									$elm$core$Maybe$map,
									function (f) {
										return _Utils_update(
											f,
											{
												k: A3(
													$author$project$Main$clampInt,
													0,
													$elm$core$List$length(f.as) - 1,
													f.k + d)
											});
									},
									model.r)
							}),
						$elm$core$Platform$Cmd$none);
				case 39:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{r: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				case 38:
					var _v7 = A2(
						$elm$core$Maybe$andThen,
						function (f) {
							return $elm$core$List$head(
								A2($elm$core$List$drop, f.k, f.as));
						},
						model.r);
					if (!_v7.$) {
						var h = _v7.a;
						return A2(
							$author$project$Main$openHit,
							h,
							_Utils_update(
								model,
								{r: $elm$core$Maybe$Nothing}));
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{r: $elm$core$Maybe$Nothing}),
							$elm$core$Platform$Cmd$none);
					}
				case 40:
					var q = msg.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Main$previewTheme,
							0,
							_Utils_update(
								model,
								{
									L: A2(
										$elm$core$Maybe$map,
										function (p) {
											return _Utils_update(
												p,
												{t: q});
										},
										model.L)
								})),
						A4($author$project$Main$showIn, 'theme-hits', 0, false, 'theme-sel'));
				case 41:
					var d = msg.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Main$previewTheme,
							A2(
								$elm$core$Maybe$withDefault,
								0,
								A2(
									$elm$core$Maybe$map,
									function (p) {
										return p.k + d;
									},
									model.L)),
							model),
						A4($author$project$Main$showIn, 'theme-hits', 0, false, 'theme-sel'));
				case 43:
					var i = msg.a;
					return _Utils_Tuple2(
						A2($author$project$Main$previewTheme, i, model),
						$author$project$Main$focusThemePicker);
				case 45:
					var h = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bn: h}),
						$elm$core$Platform$Cmd$none);
				case 46:
					var dy = msg.a;
					var acc = model.bB + dy;
					return ($elm$core$Basics$abs(acc) >= 100) ? A2(
						$author$project$Main$zoomBy,
						(acc < 0) ? 1 : (-1),
						_Utils_update(
							model,
							{bB: 0})) : _Utils_Tuple2(
						_Utils_update(
							model,
							{bB: acc}),
						$elm$core$Platform$Cmd$none);
				case 44:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{f: $elm$core$Maybe$Nothing}),
						A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Platform$Cmd$none,
							A2(
								$elm$core$Maybe$map,
								function (n) {
									return A2($author$project$Main$getGating, n, $elm$core$Maybe$Nothing);
								},
								model.c)));
				case 42:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{L: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				case 47:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								L: $elm$core$Maybe$Nothing,
								ay: A2(
									$elm$core$Maybe$withDefault,
									model.ay,
									A2(
										$elm$core$Maybe$map,
										function ($) {
											return $.bO;
										},
										model.L))
							}),
						$elm$core$Platform$Cmd$none);
				case 21:
					var d = msg.a;
					var off = msg.b;
					var now = msg.c;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{K: now, aa: off, az: d}),
						$elm$core$Platform$Cmd$none);
				case 22:
					var v = msg.a;
					return A2(
						$author$project$Main$run,
						$author$project$Keys$Show(v),
						model);
				case 23:
					return A2($author$project$Main$run, $author$project$Keys$OpenDetail, model);
				case 26:
					var name = msg.a;
					var b = msg.b;
					var result = msg.c;
					if (!result.$) {
						var lanes = result.a;
						return _Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{
									D: A3($elm$core$Dict$insert, b, lanes, model.D)
								}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var e = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'board ' + (b + (': ' + $author$project$Main$httpError(e))))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 25:
					var name = msg.a;
					var result = msg.b;
					if (!result.$) {
						var t = result.a;
						return _Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{
									dG: $elm$core$Maybe$Just(t)
								}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var e = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'tokens: ' + $author$project$Main$httpError(e))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 24:
					var name = msg.a;
					var result = msg.b;
					if (!_Utils_eq(
						model.c,
						$elm$core$Maybe$Just(name))) {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						if (!result.$) {
							var m = result.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										bs: $elm$core$Maybe$Just(m)
									}),
								$elm$core$Platform$Cmd$none);
						} else {
							var e = result.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										g: $elm$core$Maybe$Just(
											'metrics: ' + $author$project$Main$httpError(e))
									}),
								$elm$core$Platform$Cmd$none);
						}
					}
				case 27:
					var d = msg.a;
					return A2($author$project$Main$zoomBy, d, model);
				case 28:
					var id = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								F: $elm$core$Maybe$Just(id)
							}),
						(model.b === 12) ? $author$project$Main$reveal(12) : $elm$core$Platform$Cmd$none);
				case 29:
					var id = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								aP: A2($author$project$Main$toggle, id, model.aP)
							}),
						$elm$core$Platform$Cmd$none);
				case 30:
					var p = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								aO: A2($author$project$Main$toggle, p, model.aO)
							}),
						$elm$core$Platform$Cmd$none);
				case 31:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{aO: _List_Nil, aP: _List_Nil}),
						$elm$core$Platform$Cmd$none);
				case 32:
					var id = msg.a;
					var x = msg.b;
					var _v11 = model.bD;
					if (_v11.$ === 2) {
						var bs = _v11.a;
						var _v12 = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (b) {
									return _Utils_eq(b.bo, id);
								},
								bs));
						if (!_v12.$) {
							var b = _v12.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										I: $elm$core$Maybe$Just(
											{
												bi: 0,
												bo: id,
												bP: A2(
													$author$project$Timeline$plan,
													$author$project$Main$clockOf(model),
													b),
												cl: x
											}),
										F: $elm$core$Maybe$Just(id)
									}),
								$elm$core$Platform$Cmd$none);
						} else {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 33:
					var x = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								I: A2(
									$elm$core$Maybe$map,
									function (d) {
										return _Utils_update(
											d,
											{bi: x - d.cl});
									},
									model.I)
							}),
						$elm$core$Platform$Cmd$none);
				case 34:
					var _v13 = _Utils_Tuple2(model.I, model.bD);
					if ((!_v13.a.$) && (_v13.b.$ === 2)) {
						var d = _v13.a.a;
						var bs = _v13.b.a;
						var moved = $elm$core$Basics$round(d.bi / $author$project$Main$cellW) * $author$project$Main$cellMinutes(model);
						var _v14 = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (b) {
									return _Utils_eq(b.bo, d.bo);
								},
								bs));
						if (!_v14.$) {
							var b = _v14.a;
							return (!moved) ? _Utils_Tuple2(
								_Utils_update(
									model,
									{I: $elm$core$Maybe$Nothing}),
								$elm$core$Platform$Cmd$none) : A3(
								$author$project$Main$scheduleExact,
								_Utils_update(
									model,
									{I: $elm$core$Maybe$Nothing}),
								b,
								{X: d.bP.X + moved, bt: d.bP.bt});
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{I: $elm$core$Maybe$Nothing}),
								$elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{I: $elm$core$Maybe$Nothing}),
							$elm$core$Platform$Cmd$none);
					}
				case 0:
					if (!msg.a.$) {
						var repos = msg.a.a;
						var keep = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (r) {
									return _Utils_eq(
										$elm$core$Maybe$Just(r.A),
										model.c);
								},
								repos));
						var _v15 = _Utils_Tuple2(
							keep,
							$elm$core$List$head(repos));
						if (!_v15.a.$) {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										V: $author$project$Main$Ready(repos)
									}),
								$elm$core$Platform$Cmd$none);
						} else {
							if (!_v15.b.$) {
								var _v16 = _v15.a;
								var first = _v15.b.a;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											bD: $author$project$Main$Loading,
											c: $elm$core$Maybe$Just(first.A),
											V: $author$project$Main$Ready(repos)
										}),
									$elm$core$Platform$Cmd$batch(
										A2(
											$elm$core$List$cons,
											$author$project$Main$getBeads(first.A),
											$author$project$Main$getBoards(first.A))));
							} else {
								var _v17 = _v15.a;
								var _v18 = _v15.b;
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											bD: $author$project$Main$Ready(_List_Nil),
											c: $elm$core$Maybe$Nothing,
											V: $author$project$Main$Ready(repos)
										}),
									$elm$core$Platform$Cmd$none);
							}
						}
					} else {
						var e = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									V: $author$project$Main$Failed(
										$author$project$Main$httpError(e))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 2:
					if (!msg.a.$) {
						var ts = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									ay: $author$project$Theme$defaultIndex(ts),
									aS: ts
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 5:
					if (!msg.a.$) {
						var ss = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{aQ: ss}),
							$elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{aQ: _List_Nil}),
							$elm$core$Platform$Cmd$none);
					}
				case 6:
					if (!msg.b.$) {
						var name = msg.a;
						var es = msg.b.a;
						return _Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{bG: es}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var e = msg.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'edges: ' + $author$project$Main$httpError(e))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 8:
					if (!msg.b.$) {
						var name = msg.a;
						var g = msg.b.a;
						return _Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{aq: g}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var e = msg.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'unblock: ' + $author$project$Main$httpError(e))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 7:
					if (!msg.b.$) {
						var name = msg.a;
						var ps = msg.b.a;
						return _Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{bv: ps}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var e = msg.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'audit: ' + $author$project$Main$httpError(e))
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 13:
					var name = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bD: $author$project$Main$Loading,
								D: $elm$core$Dict$empty,
								bc: $author$project$Main$Loading,
								c: $elm$core$Maybe$Just(name),
								bg: $elm$core$Maybe$Nothing,
								v: $elm$core$Maybe$Nothing,
								aq: $author$project$Layout$empty,
								bs: $elm$core$Maybe$Nothing,
								aO: _List_Nil,
								bv: _List_Nil,
								aP: _List_Nil,
								F: $elm$core$Maybe$Nothing,
								f: $elm$core$Maybe$Nothing,
								dG: $elm$core$Maybe$Nothing,
								aB: $elm$core$Maybe$Nothing
							}),
						$elm$core$Platform$Cmd$batch(
							A2(
								$elm$core$List$cons,
								$author$project$Main$getBeads(name),
								_Utils_ap(
									$author$project$Main$getBoards(name),
									(model.b === 13) ? _List_fromArray(
										[
											$author$project$Main$getChat(name)
										]) : _List_Nil))));
				case 1:
					var name = msg.a;
					var result = msg.b;
					if (!_Utils_eq(
						model.c,
						$elm$core$Maybe$Just(name))) {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						if (!result.$) {
							var bs = result.a;
							var _v20 = model.bj;
							if (!_v20.$) {
								var id = _v20.a;
								return A2(
									$author$project$Main$openDetail,
									id,
									_Utils_update(
										model,
										{
											bD: $author$project$Main$Ready(bs),
											bj: $elm$core$Maybe$Nothing
										}));
							} else {
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											bD: $author$project$Main$Ready(bs)
										}),
									$elm$core$Platform$Cmd$none);
							}
						} else {
							var e = result.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										bD: $author$project$Main$Failed(
											$author$project$Main$httpError(e))
									}),
								$elm$core$Platform$Cmd$none);
						}
					}
				case 3:
					var id = msg.a;
					var result = msg.b;
					return _Utils_Tuple2(
						A3(
							$author$project$Main$withDetail,
							id,
							function (d) {
								return _Utils_update(
									d,
									{
										bY: $author$project$Main$toLoaded(result)
									});
							},
							model),
						$elm$core$Platform$Cmd$none);
				case 4:
					var id = msg.a;
					var result = msg.b;
					return _Utils_Tuple2(
						A3(
							$author$project$Main$withDetail,
							id,
							function (d) {
								return _Utils_update(
									d,
									{
										bd: $author$project$Main$toLoaded(result)
									});
							},
							model),
						$elm$core$Platform$Cmd$none);
				case 15:
					return _Utils_Tuple2(
						model,
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									function () {
									var _v21 = model.c;
									if (!_v21.$) {
										var name = _v21.a;
										return $author$project$Main$getVersion(name);
									} else {
										return $elm$core$Platform$Cmd$none;
									}
								}(),
									$author$project$Main$getClock,
									model.G.e2 ? $author$project$Main$getEvents(model.ad) : $elm$core$Platform$Cmd$none,
									(model.b === 14) ? $author$project$Main$getLanes : $elm$core$Platform$Cmd$none
								])));
				case 9:
					if (!msg.b.$) {
						var name = msg.a;
						var v = msg.b.a;
						if ((!_Utils_eq(
							model.c,
							$elm$core$Maybe$Just(name))) || _Utils_eq(
							model.aB,
							$elm$core$Maybe$Just(v))) {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						} else {
							var next = _Utils_update(
								model,
								{
									aB: $elm$core$Maybe$Just(v)
								});
							return _Utils_Tuple2(
								next,
								_Utils_eq(model.aB, $elm$core$Maybe$Nothing) ? $elm$core$Platform$Cmd$none : $author$project$Main$refresh(next));
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 14:
					var k = msg.a;
					if (!_Utils_eq(model.R, $elm$core$Maybe$Nothing)) {
						return A2($author$project$Main$settingsKey, k, model);
					} else {
						if (model.aZ) {
							return _Utils_Tuple2(
								((k === 'Escape') || ((k === 'q') || (k === 'Backspace'))) ? _Utils_update(
									model,
									{aZ: false}) : model,
								$elm$core$Platform$Cmd$none);
						} else {
							var _v22 = A2($author$project$Keys$press, model.w, k);
							switch (_v22.$) {
								case 1:
									var p = _v22.a;
									return _Utils_Tuple2(
										_Utils_update(
											model,
											{w: p}),
										$elm$core$Platform$Cmd$none);
								case 2:
									return ($elm$core$List$isEmpty(model.w) && (!model.ar)) ? _Utils_Tuple2(
										_Utils_update(
											model,
											{v: $elm$core$Maybe$Nothing, g: $elm$core$Maybe$Nothing, ak: model.ak && (k !== 'Escape')}),
										$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
										_Utils_update(
											model,
											{ar: false, w: _List_Nil}),
										$elm$core$Platform$Cmd$none);
								default:
									var a = _v22.a;
									return A2(
										$author$project$Main$run,
										a,
										_Utils_update(
											model,
											{g: $elm$core$Maybe$Nothing, w: _List_Nil}));
							}
						}
					}
				case 16:
					var s = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								m: A2(
									$elm$core$Maybe$map,
									function (c) {
										return _Utils_update(
											c,
											{aR: s});
									},
									model.m)
							}),
						$elm$core$Platform$Cmd$none);
				case 19:
					var nick = msg.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								m: A2(
									$elm$core$Maybe$map,
									function (c) {
										return _Utils_update(
											c,
											{
												aR: c.aR + ((($elm$core$String$isEmpty(c.aR) || A2($elm$core$String$endsWith, ' ', c.aR)) ? '' : ' ') + ('@' + (nick + ' ')))
											});
									},
									model.m)
							}),
						$author$project$Main$focusComposer);
				case 20:
					var _v23 = model.aQ;
					if (!_v23.b) {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						var ss = _v23;
						var used = A2(
							$elm$core$Maybe$withDefault,
							0,
							A2(
								$elm$core$Maybe$map,
								function (c) {
									return $elm$core$List$length(
										A2($elm$core$String$indices, '@', c.aR));
								},
								model.m));
						var _v24 = $elm$core$List$head(
							A2(
								$elm$core$List$drop,
								A2(
									$elm$core$Basics$modBy,
									$elm$core$List$length(ss),
									used),
								ss));
						if (!_v24.$) {
							var s = _v24.a;
							var $temp$msg = $author$project$Main$Mention(s.cb),
								$temp$model = model;
							msg = $temp$msg;
							model = $temp$model;
							continue update;
						} else {
							return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
						}
					}
				case 18:
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{m: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				case 17:
					var _v25 = _Utils_Tuple2(model.m, model.c);
					if (!_v25.a.$) {
						var text = _v25.a.a.aR;
						var kind = _v25.a.a.eB;
						if (kind === 5) {
							return _Utils_Tuple2(
								model,
								$author$project$Main$postRepo(text));
						} else {
							if (kind === 6) {
								return _Utils_Tuple2(
									model,
									$author$project$Main$deleteRepo(
										$elm$core$String$trim(text)));
							} else {
								var _v26 = _Utils_Tuple2(model.m, model.c);
								if ((!_v26.a.$) && (!_v26.b.$)) {
									var c = _v26.a.a;
									var repo = _v26.b.a;
									return _Utils_Tuple2(
										model,
										A2(
											$author$project$Main$postOp,
											repo,
											$author$project$Main$composeFields(c)));
								} else {
									return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
								}
							}
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				case 11:
					if (!msg.a.$) {
						var name = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bD: $author$project$Main$Loading,
									m: $elm$core$Maybe$Nothing,
									c: $elm$core$Maybe$Just(name),
									v: $elm$core$Maybe$Nothing,
									g: $elm$core$Maybe$Just('added ' + name),
									F: $elm$core$Maybe$Nothing,
									aB: $elm$core$Maybe$Nothing
								}),
							$elm$core$Platform$Cmd$batch(
								A2(
									$elm$core$List$cons,
									$author$project$Main$getRepos,
									A2(
										$elm$core$List$cons,
										$author$project$Main$getBeads(name),
										$author$project$Main$getBoards(name)))));
					} else {
						var e = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just('not added: ' + e)
								}),
							$elm$core$Platform$Cmd$none);
					}
				case 12:
					if (!msg.b.$) {
						var name = msg.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									m: $elm$core$Maybe$Nothing,
									g: $elm$core$Maybe$Just('removed ' + (name + ' (its folder stays on disk)'))
								}),
							$author$project$Main$getRepos);
					} else {
						var name = msg.a;
						var e = msg.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just(
										'not removed ' + (name + (': ' + $author$project$Main$httpError(e))))
								}),
							$elm$core$Platform$Cmd$none);
					}
				default:
					if (!msg.a.$) {
						var r = msg.a.a;
						var next = _Utils_update(
							model,
							{
								m: $elm$core$Maybe$Nothing,
								g: $elm$core$Maybe$Just(
									$author$project$Main$deliveryNote(r.b$))
							});
						return _Utils_Tuple2(
							next,
							$author$project$Main$refresh(next));
					} else {
						var e = msg.a.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									g: $elm$core$Maybe$Just('rejected: ' + e)
								}),
							$elm$core$Platform$Cmd$none);
					}
			}
		}
	});
var $author$project$Main$Open = {$: 23};
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$core$String$concat = function (strings) {
	return A2($elm$core$String$join, '', strings);
};
var $author$project$Theme$css = function (s) {
	return ':root{' + ($elm$core$String$concat(
		A2(
			$elm$core$List$map,
			function (_v0) {
				var k = _v0.a;
				var v = _v0.b;
				return '--' + (k + (':' + (v + ';')));
			},
			$elm$core$Dict$toList(s.C))) + (((s.fv === 'light') ? '--shade:var(--base04);' : '--shade:var(--base01);') + '}'));
};
var $elm$html$Html$div = _VirtualDom_node('div');
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $elm$json$Json$Decode$lazy = function (thunk) {
	return A2(
		$elm$json$Json$Decode$andThen,
		thunk,
		$elm$json$Json$Decode$succeed(0));
};
var $elm$core$String$words = _String_words;
function $author$project$Widgets$cyclic$insideSel() {
	return A2(
		$elm$json$Json$Decode$andThen,
		function (cls) {
			return A2(
				$elm$core$List$member,
				'current',
				$elm$core$String$words(cls)) ? $elm$json$Json$Decode$succeed(0) : A2(
				$elm$json$Json$Decode$field,
				'parentElement',
				$elm$json$Json$Decode$lazy(
					function (_v0) {
						return $author$project$Widgets$cyclic$insideSel();
					}));
		},
		A2(
			$elm$json$Json$Decode$field,
			'classList',
			A2($elm$json$Json$Decode$field, 'value', $elm$json$Json$Decode$string)));
}
var $author$project$Widgets$insideSel = $author$project$Widgets$cyclic$insideSel();
$author$project$Widgets$cyclic$insideSel = function () {
	return $author$project$Widgets$insideSel;
};
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$Main$loaded = F2(
	function (l, f) {
		switch (l.$) {
			case 0:
				return _List_fromArray(
					[
						$elm$html$Html$text('loading…')
					]);
			case 1:
				var e = l.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('error')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(e)
							]))
					]);
			default:
				var v = l.a;
				return f(v);
		}
	});
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $author$project$Keys$allKeys = A2(
	$elm$core$List$map,
	function (_v0) {
		var path = _v0.a;
		var label = _v0.b;
		return _Utils_Tuple2(path, label);
	},
	$author$project$Keys$leaves);
var $elm$html$Html$span = _VirtualDom_node('span');
var $author$project$Main$viewAllKeys = function (model) {
	return (!model.aZ) ? $elm$html$Html$text('') : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('finder')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('finderbox wide')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('findhead')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('findmode')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('ALL KEYS')
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('dim')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(
											$elm$core$List$length($author$project$Keys$allKeys)) + ' keys from normal mode · Esc closes')
									]))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('allkeys')
							]),
						A2(
							$elm$core$List$map,
							function (_v0) {
								var path = _v0.a;
								var label = _v0.b;
								return A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('keyrow')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('keys')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(
													A2(
														$elm$core$String$join,
														' ',
														A2($elm$core$List$map, $author$project$Keys$keyName, path)))
												])),
											A2(
											$elm$html$Html$span,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text(label)
												]))
										]));
							},
							$author$project$Keys$allKeys))
					]))
			]));
};
var $author$project$Main$Do = function (a) {
	return {$: 49, a: a};
};
var $elm$html$Html$a = _VirtualDom_node('a');
var $author$project$Keys$barHints = function (v) {
	var common = _List_fromArray(
		[
			_Utils_Tuple2('f', 'find'),
			_Utils_Tuple2('s', 'search'),
			_Utils_Tuple2('gt', 'view'),
			_Utils_Tuple2('[[ ]]', 'section'),
			_Utils_Tuple2('zz', 'center'),
			_Utils_Tuple2('⏎', 'discuss'),
			_Utils_Tuple2('c', 'comment'),
			_Utils_Tuple2('a', 'ask'),
			_Utils_Tuple2('n', 'new'),
			_Utils_Tuple2('SPC', 'menu'),
			_Utils_Tuple2('?', 'keys')
		]);
	switch (v) {
		case 1:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('hjkl', 'move'),
						_Utils_Tuple2('HL', 'to column'),
						_Utils_Tuple2('JK', 'priority')
					]),
				common);
		case 0:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('jk', 'move'),
						_Utils_Tuple2('HL', 'status'),
						_Utils_Tuple2('JK', 'priority')
					]),
				common);
		case 2:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('jk', 'select'),
						_Utils_Tuple2('HL', 'status'),
						_Utils_Tuple2('JK', 'priority')
					]),
				common);
		case 3:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('jk', 'row'),
						_Utils_Tuple2('hl', 'scroll'),
						_Utils_Tuple2('HL', 'move task'),
						_Utils_Tuple2('<>', 'shorten/extend'),
						_Utils_Tuple2('drag', 'move'),
						_Utils_Tuple2('+ -', 'zoom')
					]),
				common);
		case 4:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('jk', 'move'),
						_Utils_Tuple2('JK', 'priority'),
						_Utils_Tuple2('SPC e e', 'set epic')
					]),
				common);
		case 5:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('hjkl', 'move'),
						_Utils_Tuple2('JK', 'priority'),
						_Utils_Tuple2('SPC e e', 'set epic')
					]),
				common);
		case 6:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('hjkl', 'move'),
						_Utils_Tuple2('HL', 'now/next/later'),
						_Utils_Tuple2('JK', 'priority')
					]),
				common);
		case 7:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('hjkl', 'move'),
						_Utils_Tuple2('HL', 'week'),
						_Utils_Tuple2('JK', 'priority')
					]),
				common);
		case 8:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('Tab', 'next view')
					]),
				common);
		case 9:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('jk', 'move'),
						_Utils_Tuple2('JK', 'priority'),
						_Utils_Tuple2('HL', 'effort')
					]),
				common);
		case 10:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('SPC v d', 'metrics')
					]),
				common);
		case 11:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('SPC v $', 'tokens'),
						_Utils_Tuple2('click', 'select bead')
					]),
				common);
		case 12:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('click', 'select'),
						_Utils_Tuple2('SPC v p', 'rings')
					]),
				common);
		case 13:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('click', 'select bead'),
						_Utils_Tuple2('SPC v c', 'chat')
					]),
				common);
		default:
			return _Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2('click', 'go to bead'),
						_Utils_Tuple2('SPC v a', 'lanes')
					]),
				common);
	}
};
var $elm$html$Html$Attributes$href = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$html$Html$Attributes$rel = _VirtualDom_attribute('rel');
var $author$project$Stats$count = function (f) {
	return A2(
		$elm$core$Basics$composeR,
		$elm$core$List$filter(f),
		$elm$core$List$length);
};
var $author$project$Agile$dayOfMs = function (ms) {
	return (ms / 86400000) | 0;
};
var $elm$core$List$sort = function (xs) {
	return A2($elm$core$List$sortBy, $elm$core$Basics$identity, xs);
};
var $author$project$Agile$percentile = F2(
	function (p, xs) {
		var _v0 = $elm$core$List$sort(xs);
		if (!_v0.b) {
			return 0;
		} else {
			var sorted = _v0;
			var n = $elm$core$List$length(sorted);
			var i = $elm$core$Basics$ceiling((p / 100) * n) - 1;
			return A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$head(
					A2(
						$elm$core$List$drop,
						A2(
							$elm$core$Basics$max,
							0,
							A2($elm$core$Basics$min, n - 1, i)),
						sorted)));
		}
	});
var $author$project$Agile$weekStart = function (day) {
	return day - A2($elm$core$Basics$modBy, 7, day + 3);
};
var $author$project$Agile$flow = F2(
	function (today, beads) {
		var cur = $author$project$Agile$weekStart(today);
		var starts = A2(
			$elm$core$List$map,
			function (i) {
				return cur - (7 * (7 - i));
			},
			A2($elm$core$List$range, 0, 7));
		var createdDay = function (b) {
			return $author$project$Agile$dayOfMs(b.d4);
		};
		var closedDay = function (b) {
			return A2($elm$core$Maybe$map, $author$project$Agile$dayOfMs, b.d0);
		};
		var lead = A2(
			$elm$core$List$filterMap,
			function (b) {
				return A2(
					$elm$core$Maybe$map,
					function (c) {
						return A2(
							$elm$core$Basics$max,
							0,
							c - createdDay(b));
					},
					closedDay(b));
			},
			beads);
		var stat = function (s) {
			return {
				cH: $elm$core$List$length(
					A2(
						$elm$core$List$filter,
						function (b) {
							return A2(
								$elm$core$Maybe$withDefault,
								false,
								A2(
									$elm$core$Maybe$map,
									function (d) {
										return (_Utils_cmp(d, s) > -1) && (_Utils_cmp(d, s + 7) < 0);
									},
									closedDay(b)));
						},
						beads)),
				cJ: $elm$core$List$length(
					A2(
						$elm$core$List$filter,
						function (b) {
							return (_Utils_cmp(
								createdDay(b),
								s) > -1) && (_Utils_cmp(
								createdDay(b),
								s + 7) < 0);
						},
						beads)),
				dx: s,
				dH: $elm$core$List$length(
					A2(
						$elm$core$List$filter,
						function (b) {
							return A2(
								$elm$core$Maybe$withDefault,
								false,
								A2(
									$elm$core$Maybe$map,
									function (d) {
										return _Utils_cmp(d, s + 7) < 0;
									},
									closedDay(b)));
						},
						beads)),
				dI: $elm$core$List$length(
					A2(
						$elm$core$List$filter,
						function (b) {
							return _Utils_cmp(
								createdDay(b),
								s + 7) < 0;
						},
						beads))
			};
		};
		return {
			c1: lead,
			db: A2($author$project$Agile$percentile, 50, lead),
			dc: A2($author$project$Agile$percentile, 85, lead),
			dd: A2($author$project$Agile$percentile, 95, lead),
			dM: A2($elm$core$List$map, stat, starts)
		};
	});
var $author$project$Stats$lanes = F3(
	function (boards, view, beads) {
		return A2(
			$elm$core$Maybe$withDefault,
			_List_Nil,
			A3($author$project$Agile$columnsFor, boards, view, beads));
	});
var $author$project$Stats$n = F2(
	function (k, label) {
		return $elm$core$String$fromInt(k) + (' ' + label);
	});
var $author$project$Stats$outcomes = A2(
	$elm$core$Basics$composeL,
	$elm$core$List$length,
	$elm$core$List$filter(
		A2(
			$elm$core$Basics$composeL,
			$elm$core$List$any(
				$elm$core$String$startsWith('outcome:')),
			function ($) {
				return $.c0;
			})));
var $author$project$Stats$quickWins = F2(
	function (boards, beads) {
		return A2(
			$elm$core$List$concatMap,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$second,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$List$drop(1),
					A2(
						$elm$core$Basics$composeR,
						$elm$core$List$take(2),
						$elm$core$List$concatMap(
							function ($) {
								return $.bD;
							})))),
			A2(
				$elm$core$List$take,
				3,
				A2($author$project$Agile$matrixRows, boards, beads)));
	});
var $author$project$Types$weightOf = function (b) {
	return A2(
		$elm$core$Maybe$withDefault,
		0,
		A2(
			$elm$core$Maybe$andThen,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$String$dropLeft(7),
				$elm$core$String$toInt),
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					$elm$core$String$startsWith('weight:'),
					b.c0))));
};
var $author$project$Stats$summary = F6(
	function (today, clock, view, beads, gating, boards) {
		switch (view) {
			case 1:
				return A2(
					$elm$core$List$cons,
					A2(
						$author$project$Stats$n,
						$elm$core$List$length(beads),
						'beads'),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var s = _v1.a;
							var bs = _v1.b;
							return A2(
								$author$project$Stats$n,
								$elm$core$List$length(bs),
								$author$project$Types$statusLabel(s));
						},
						$author$project$Board$columns(beads)));
			case 0:
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(beads),
						'beads'),
						A2(
						$author$project$Stats$n,
						A2(
							$author$project$Stats$count,
							function (b) {
								return !_Utils_eq(b.cn, $author$project$Types$Closed);
							},
							beads),
						'open'),
						A2(
						$author$project$Stats$n,
						A2(
							$author$project$Stats$count,
							function (b) {
								return _Utils_eq(b.cn, $author$project$Types$Closed);
							},
							beads),
						'closed'),
						A2(
						$author$project$Stats$n,
						A2(
							$author$project$Stats$count,
							function (b) {
								return (b.e3 <= 1) && (!_Utils_eq(b.cn, $author$project$Types$Closed));
							},
							beads),
						'urgent')
					]);
			case 2:
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(gating.b5),
						'waiting or holding up'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								function (x) {
									return (!x.dz) && (x.bK > 0);
								},
								gating.b5)),
						'free others'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(gating.cK),
						'critical')
					]);
			case 12:
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						A2(
							$author$project$Stats$count,
							function (b) {
								return A2($elm$core$List$member, 'ring', b.c0);
							},
							beads),
						'rings'),
						A2(
						$author$project$Stats$n,
						A2(
							$author$project$Stats$count,
							function (b) {
								return A2($elm$core$List$member, 'stage:verified', b.c0);
							},
							beads),
						'verified')
					]);
			case 4:
				var groups = A2(
					$elm$core$List$filter,
					function (g) {
						return !_Utils_eq(g.bI, $elm$core$Maybe$Nothing);
					},
					$author$project$Agile$epicGroups(beads));
				var _v2 = $author$project$Agile$progress(
					A2(
						$elm$core$List$concatMap,
						function ($) {
							return $.a0;
						},
						groups));
				var done = _v2.a;
				var total = _v2.b;
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(groups),
						'epics'),
						$elm$core$String$fromInt(done) + ('/' + ($elm$core$String$fromInt(total) + ' stories done'))
					]);
			case 5:
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								function (g) {
									return !_Utils_eq(g.bI, $elm$core$Maybe$Nothing);
								},
								$author$project$Agile$epicGroups(beads))),
						'epics'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(beads),
						'beads')
					]);
			case 6:
				return A2(
					$elm$core$List$map,
					function (c) {
						return A2(
							$author$project$Stats$n,
							$elm$core$List$length(c.bD),
							c.W);
					},
					A3($author$project$Stats$lanes, boards, 6, beads));
			case 7:
				return A2(
					$elm$core$List$map,
					function (c) {
						return A2(
							$author$project$Stats$n,
							$elm$core$List$length(c.bD),
							c.W);
					},
					A2(
						$elm$core$List$filter,
						function (c) {
							return !$elm$core$List$isEmpty(c.bD);
						},
						A3($author$project$Stats$lanes, boards, 7, beads)));
			case 8:
				var f = A2($author$project$Agile$flow, today, beads);
				return _List_fromArray(
					[
						'lead time p50 ' + ($elm$core$String$fromInt(f.db) + 'd'),
						'p85 ' + ($elm$core$String$fromInt(f.dc) + 'd'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$sum(
							A2(
								$elm$core$List$map,
								function ($) {
									return $.cH;
								},
								f.dM)),
						'closed in 8 weeks')
					]);
			case 10:
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$author$project$Stats$outcomes(beads),
						'reports'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								function (b) {
									return $author$project$Types$weightOf(b) > 0;
								},
								beads)),
						'weighed')
					]);
			case 11:
				return _List_Nil;
			case 13:
				return _List_Nil;
			case 14:
				return _List_Nil;
			case 9:
				var quick = A2($author$project$Stats$quickWins, boards, beads);
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								function (b) {
									return !_Utils_eq(b.cn, $author$project$Types$Closed);
								},
								beads)),
						'open'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(quick),
						'quick wins (frees work, up to 5 points)')
					]);
			default:
				var ss = A2($author$project$Timeline$spans, clock, beads);
				var late = A2(
					$elm$core$List$filter,
					function (s) {
						return s.bR && ((_Utils_cmp(s.X, clock.cc) < 0) && (!_Utils_eq(s.bY.cn, $author$project$Types$Closed)));
					},
					ss);
				return _List_fromArray(
					[
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								function ($) {
									return $.bR;
								},
								ss)),
						'scheduled'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(
							A2(
								$elm$core$List$filter,
								A2(
									$elm$core$Basics$composeL,
									$elm$core$Basics$not,
									function ($) {
										return $.bR;
									}),
								ss)),
						'unscheduled'),
						A2(
						$author$project$Stats$n,
						$elm$core$List$length(late),
						'late')
					]);
		}
	});
var $elm$html$Html$Attributes$target = $elm$html$Html$Attributes$stringProperty('target');
var $elm$html$Html$Attributes$title = $elm$html$Html$Attributes$stringProperty('title');
var $author$project$Main$viewBar = function (model) {
	var pending = A2(
		$elm$core$String$join,
		' ',
		A2(
			$elm$core$List$map,
			function (k) {
				return (k === ' ') ? 'SPC' : k;
			},
			model.w));
	var beads = function () {
		var _v2 = model.bD;
		if (_v2.$ === 2) {
			var bs = _v2.a;
			return bs;
		} else {
			return _List_Nil;
		}
	}();
	var _v0 = (!_Utils_eq(model.C, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-COMMAND-', 'insert') : ((!_Utils_eq(model.R, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-SETTINGS-', 'insert') : ((!_Utils_eq(model.r, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-FIND-', 'insert') : ((!_Utils_eq(model.L, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-THEME-', 'insert') : ((!_Utils_eq(model.m, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-INSERT-', 'insert') : ((!_Utils_eq(model.I, $elm$core$Maybe$Nothing)) ? _Utils_Tuple2('-DRAG-', 'drag') : _Utils_Tuple2(
		'-' + ($author$project$Keys$viewName(model.b) + '-'),
		'normal'))))));
	var mode = _v0.a;
	var modeClass = _v0.b;
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('bar')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('mode ' + modeClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(mode)
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('pending')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(pending)
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('vname')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						(model.b === 3) ? ('zoom ' + $author$project$Timeline$zoomAt(model.aD).A) : '')
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('vstats')
					]),
				A2(
					$elm$core$List$map,
					function (s) {
						return A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('stat')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(s)
								]));
					},
					A6(
						$author$project$Stats$summary,
						model.az,
						$author$project$Main$clockOf(model),
						model.b,
						$author$project$Main$loadedBeads(model),
						model.aq,
						model.D))),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('hints')
					]),
				A2(
					$elm$core$List$map,
					function (_v1) {
						var k = _v1.a;
						var label = _v1.b;
						return A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hint')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('key')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(k)
										])),
									$elm$html$Html$text(' ' + label)
								]));
					},
					$author$project$Keys$barHints(model.b))),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('bell'),
						$elm$html$Html$Attributes$title('notifications (N)'),
						$elm$html$Html$Events$onClick(
						$author$project$Main$Do($author$project$Keys$OpenNotes))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						'🔔' + ((model.aV > 0) ? (' ' + $elm$core$String$fromInt(model.aV)) : ''))
					])),
				A2(
				$elm$html$Html$a,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('sponsor'),
						$elm$html$Html$Attributes$href($author$project$Main$sponsorUrl),
						$elm$html$Html$Attributes$target('_blank'),
						$elm$html$Html$Attributes$rel('noopener noreferrer')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Sponsor <3')
					]))
			]));
};
var $author$project$Widgets$epicChip = function (title) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('chip epictag')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('◆ ' + title)
			]));
};
var $author$project$Widgets$labelChip = function (l) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class(
				'chip lc' + $elm$core$String$fromInt(
					A2(
						$elm$core$Basics$modBy,
						7,
						$elm$core$List$sum(
							A2(
								$elm$core$List$map,
								$elm$core$Char$toCode,
								$elm$core$String$toList(l))))))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(l)
			]));
};
var $author$project$Widgets$chips = function (b) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('chips')
			]),
		_Utils_ap(
			A2(
				$elm$core$List$map,
				$author$project$Widgets$epicChip,
				A2(
					$elm$core$List$map,
					function ($) {
						return $.W;
					},
					b.cQ)),
			A2($elm$core$List$map, $author$project$Widgets$labelChip, b.c0)));
};
var $author$project$Main$viewBeadHead = F2(
	function (_v0, b) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dtitle')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('id')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(b.bo)
							])),
						$elm$html$Html$text(' ' + b.W)
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dmeta dim')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						A2(
							$elm$core$String$join,
							'  ',
							_List_fromArray(
								[
									$author$project$Types$statusLabel(b.cn),
									b.eB,
									'P' + $elm$core$String$fromInt(b.e3),
									$elm$core$String$isEmpty(b.a_) ? 'unassigned' : ('@' + b.a_)
								])))
					])),
				$elm$core$List$isEmpty(b.cQ) ? $elm$html$Html$text('') : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dmeta')
					]),
				_List_fromArray(
					[
						$author$project$Widgets$chips(b)
					])),
				$elm$core$List$isEmpty(b.c0) ? $elm$html$Html$text('') : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dmeta dim')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						A2(
							$elm$core$String$join,
							' ',
							A2(
								$elm$core$List$map,
								function (l) {
									return '#' + l;
								},
								b.c0)))
					])),
				$elm$core$List$isEmpty(b.cN) ? $elm$html$Html$text('') : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dmeta')
					]),
				A2(
					$elm$core$List$cons,
					$elm$html$Html$text('depends on: '),
					A2(
						$elm$core$List$map,
						function (dep) {
							return A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('id')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(dep.eV + (' (' + (dep.eB + ') ')))
									]));
						},
						b.cN))),
				$elm$core$String$isEmpty(b.cO) ? $elm$html$Html$text('') : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('ddesc')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(b.cO)
					]))
			]);
	});
var $author$project$Main$viewComments = function (cs) {
	return $elm$core$List$isEmpty(cs) ? _List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dim')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('no comments yet — c to comment, a to ask the implementer')
				]))
		]) : A2(
		$elm$core$List$map,
		function (c) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('comment')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('author')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(c.bC)
									])),
								$elm$html$Html$text('  ' + c.cJ)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('ctext')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(c.aR)
							]))
					]));
		},
		cs);
};
var $author$project$Main$Draft = function (a) {
	return {$: 16, a: a};
};
var $author$project$Main$CancelCompose = {$: 18};
var $author$project$Main$MentionNext = {$: 20};
var $author$project$Main$Submit = {$: 17};
var $author$project$Main$composerKeys = A2(
	$elm$json$Json$Decode$andThen,
	function (_v0) {
		var k = _v0.a;
		var ctrl = _v0.b;
		return (k === 'Escape') ? $elm$json$Json$Decode$succeed(
			_Utils_Tuple2($author$project$Main$CancelCompose, true)) : (((k === 'Enter') && ctrl) ? $elm$json$Json$Decode$succeed(
			_Utils_Tuple2($author$project$Main$Submit, true)) : ((k === 'Tab') ? $elm$json$Json$Decode$succeed(
			_Utils_Tuple2($author$project$Main$MentionNext, true)) : $elm$json$Json$Decode$fail('typing')));
	},
	A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool)));
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 2, a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $elm$html$Html$Attributes$rows = function (n) {
	return A2(
		_VirtualDom_attribute,
		'rows',
		$elm$core$String$fromInt(n));
};
var $elm$html$Html$textarea = _VirtualDom_node('textarea');
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$Main$viewComposer = F2(
	function (model, c) {
		var label = function () {
			var _v0 = c.eB;
			switch (_v0) {
				case 0:
					return 'new bead title';
				case 1:
					return 'comment on ' + c.f;
				case 2:
					return 'ask on ' + (c.f + ' — @name sends it to that session');
				case 3:
					return 'rename ' + c.f;
				case 5:
					return 'add repos: one per line, path or name:path (name defaults to the folder name); ~ is home';
				case 6:
					return 'remove a repo: type its name (the folder stays on disk)';
				case 7:
					return 'put ' + (c.f + ' in an epic: type the epic id');
				case 8:
					return 'take ' + (c.f + ' out of an epic: type the epic id');
				case 4:
					return c.f + ' depends on … (bead id, or repo:id for another repo)';
				case 9:
					return 'add a label to ' + c.f;
				default:
					return 'remove a label from ' + c.f;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('composer')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(label + '   (Ctrl+Enter send, Tab mention a session, Esc cancel)')
						])),
					A2(
					$elm$html$Html$textarea,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('composer'),
							$elm$html$Html$Attributes$value(c.aR),
							$elm$html$Html$Attributes$rows(4),
							$elm$html$Html$Events$onInput($author$project$Main$Draft),
							A2($elm$html$Html$Events$preventDefaultOn, 'keydown', $author$project$Main$composerKeys)
						]),
					_List_Nil),
					($elm$core$List$isEmpty(model.aQ) || ((!c.eB) || (c.eB === 3))) ? $elm$html$Html$text('') : A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					A2(
						$elm$core$List$cons,
						$elm$html$Html$text('live sessions: '),
						A2(
							$elm$core$List$map,
							function (s) {
								return A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('chip'),
											$elm$html$Html$Events$onClick(
											$author$project$Main$Mention(s.cb))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('@' + s.cb)
										]));
							},
							model.aQ)))
				]));
	});
var $author$project$Main$viewComposerOrHint = function (model) {
	var _v0 = model.m;
	if (!_v0.$) {
		var c = _v0.a;
		return A2($author$project$Main$viewComposer, model, c);
	} else {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dim hint')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('c comment · a ask · SPC e … edit · Esc close')
				]));
	}
};
var $author$project$Main$viewDetail = function (model) {
	var _v0 = model.v;
	if (_v0.$ === 1) {
		var _v1 = model.m;
		if (!_v1.$) {
			var c = _v1.a;
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('detail')
					]),
				_List_fromArray(
					[
						A2($author$project$Main$viewComposer, model, c)
					]));
		} else {
			return $elm$html$Html$text('');
		}
	} else {
		var d = _v0.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('detail'),
					$elm$html$Html$Attributes$id('detail')
				]),
			_Utils_ap(
				A2(
					$author$project$Main$loaded,
					d.bY,
					$author$project$Main$viewBeadHead(model)),
				_Utils_ap(
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('discussion')
								]),
							A2($author$project$Main$loaded, d.bd, $author$project$Main$viewComments))
						]),
					_List_fromArray(
						[
							$author$project$Main$viewComposerOrHint(model)
						]))));
	}
};
var $author$project$Main$FinderInput = function (a) {
	return {$: 35, a: a};
};
var $author$project$Main$Select = function (a) {
	return {$: 28, a: a};
};
var $elm$html$Html$Attributes$autocomplete = function (bool) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'autocomplete',
		bool ? 'on' : 'off');
};
var $elm$html$Html$Attributes$classList = function (classes) {
	return $elm$html$Html$Attributes$class(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2($elm$core$List$filter, $elm$core$Tuple$second, classes))));
};
var $author$project$Main$FinderClose = {$: 39};
var $author$project$Main$FinderMove = function (a) {
	return {$: 37, a: a};
};
var $author$project$Main$FinderOpen = {$: 38};
var $author$project$Main$finderKeys = A2(
	$elm$json$Json$Decode$andThen,
	function (_v0) {
		var k = _v0.a;
		var ctrl = _v0.b;
		var _v1 = _Utils_Tuple2(k, ctrl);
		_v1$6:
		while (true) {
			switch (_v1.a) {
				case 'Escape':
					return $elm$json$Json$Decode$succeed($author$project$Main$FinderClose);
				case 'Enter':
					return $elm$json$Json$Decode$succeed($author$project$Main$FinderOpen);
				case 'ArrowDown':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$FinderMove(1));
				case 'ArrowUp':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$FinderMove(-1));
				case 'n':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$FinderMove(1));
					} else {
						break _v1$6;
					}
				case 'p':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$FinderMove(-1));
					} else {
						break _v1$6;
					}
				default:
					break _v1$6;
			}
		}
		return $elm$json$Json$Decode$fail('typing');
	},
	A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool)));
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$Attributes$placeholder = $elm$html$Html$Attributes$stringProperty('placeholder');
var $author$project$Main$viewFinder = function (model) {
	var _v0 = model.r;
	if (_v0.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var f = _v0.a;
		var multi = function () {
			var _v1 = model.V;
			if (_v1.$ === 2) {
				var rs = _v1.a;
				return $elm$core$List$length(rs) > 1;
			} else {
				return false;
			}
		}();
		var row = F2(
			function (i, h) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('hit', true),
									_Utils_Tuple2(
									'current',
									_Utils_eq(i, f.k))
								])),
							$elm$html$Html$Events$onClick(
							$author$project$Main$Select(h.bo))
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitid')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									_Utils_ap(
										multi ? (h.ch + ' ') : '',
										h.bo))
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hittitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(h.W)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitfield')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(h.cT)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitsnip dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(h.dw)
								]))
						]));
			});
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('finder')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('finderbox')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('findhead')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('findmode')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											f.bl ? 'FIND (fuzzy)' : 'SEARCH (exact)')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('id, title, text, comments, labels, epics, dates')
										]))
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$id('finder'),
									$elm$html$Html$Attributes$value(f.t),
									$elm$html$Html$Attributes$placeholder('type to search'),
									$elm$html$Html$Attributes$autocomplete(false),
									$elm$html$Html$Events$onInput($author$project$Main$FinderInput),
									A2($elm$html$Html$Events$on, 'keydown', $author$project$Main$finderKeys)
								]),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hits')
								]),
							$elm$core$List$isEmpty(f.as) ? _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim hitnone')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$isEmpty(
												$elm$core$String$trim(f.t)) ? 'start typing' : f.aL)
										]))
								]) : A2($elm$core$List$indexedMap, row, f.as)),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim findfoot')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('↑ ↓ or Ctrl+p Ctrl+n move · Enter open · Esc close')
								]))
						]))
				]));
	}
};
var $author$project$Main$viewFlash = function (model) {
	var _v0 = model.g;
	if (!_v0.$) {
		var s = _v0.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('flash')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(s)
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $author$project$Main$GotoBead = F2(
	function (a, b) {
		return {$: 50, a: a, b: b};
	});
var $author$project$Lanes$elapsed = function (ms) {
	var s = (ms / 1000) | 0;
	return $elm$core$String$fromInt((s / 60) | 0) + (':' + A3(
		$elm$core$String$padLeft,
		2,
		'0',
		$elm$core$String$fromInt(
			A2($elm$core$Basics$modBy, 60, s))));
};
var $author$project$Lanes$etaPercent = function (l) {
	return A2(
		$elm$core$Maybe$map,
		function (eta) {
			return ((100 * l.bH) / A2(
				$elm$core$Basics$max,
				1,
				l.bH + A2($elm$core$Basics$max, 0, eta))) | 0;
		},
		l.cS);
};
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $author$project$Lanes$row = F2(
	function (_goto, l) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('lanerow'),
					$elm$html$Html$Events$onClick(
					A2(_goto, l.ch, l.bY))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ldot st-' + l.cm),
							$elm$html$Html$Attributes$title(l.cm)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('●')
						])),
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(l.dQ)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							_Utils_ap(
								l.c2,
								$elm$core$String$isEmpty(l.b2) ? '' : ('/' + l.b2)))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ltitle')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(l.ch + (':' + l.bY))
								])),
							$elm$html$Html$text(' ' + l.W)
						])),
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Lanes$elapsed(l.bH))
						])),
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$fromInt(l.dG))
						])),
					function () {
					var _v0 = $author$project$Lanes$etaPercent(l);
					if (!_v0.$) {
						var p = _v0.a;
						return A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('etabar'),
									$elm$html$Html$Attributes$title(
									$elm$core$String$fromInt(p) + '%')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('etafill'),
											A2(
											$elm$html$Html$Attributes$style,
											'width',
											$elm$core$String$fromInt(
												A2($elm$core$Basics$min, 100, p)) + '%')
										]),
									_List_Nil)
								]));
					} else {
						return A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('—')
								]));
					}
				}()
				]));
	});
var $author$project$Lanes$table = F3(
	function (_goto, none, lanes) {
		return $elm$core$List$isEmpty(lanes) ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dim')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(none)
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('lanetable')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('lanerow lanehead')
						]),
					_List_fromArray(
						[
							A2($elm$html$Html$span, _List_Nil, _List_Nil),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('AGENT')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('MODEL')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('BEAD')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('ELAPSED')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('TOKENS')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('ETA')
								]))
						])),
				A2(
					$elm$core$List$map,
					$author$project$Lanes$row(_goto),
					lanes)));
	});
var $author$project$Lanes$view = F2(
	function (_goto, ls) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('lanes')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dtitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							'Live runs: ' + $elm$core$String$fromInt(
								$elm$core$List$length(ls.b8)))
						])),
					A3($author$project$Lanes$table, _goto, 'no agent is running', ls.b8),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dtitle recent')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Recently ended')
						])),
					A3($author$project$Lanes$table, _goto, 'nothing ended yet', ls.dj)
				]));
	});
var $author$project$Main$ClearFilter = {$: 31};
var $author$project$Main$Hover = function (a) {
	return {$: 45, a: a};
};
var $author$project$Main$TogglePhase = function (a) {
	return {$: 30, a: a};
};
var $author$project$Main$ToggleRing = function (a) {
	return {$: 29, a: a};
};
var $author$project$Charts$panel = F2(
	function (title, body) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('panel')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ctitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(title)
						])),
					body
				]));
	});
var $elm$core$String$fromFloat = _String_fromNumber;
var $author$project$Charts$one = F2(
	function (v, unit) {
		if (!v.$) {
			var x = v.a;
			return _Utils_ap(
				$elm$core$String$fromFloat(
					$elm$core$Basics$round(x * 10) / 10),
				unit);
		} else {
			return '—';
		}
	});
var $author$project$Charts$thousands = function (v) {
	if (!v.$) {
		var x = v.a;
		return (x >= 1000) ? A2(
			$author$project$Charts$one,
			$elm$core$Maybe$Just(x / 1000),
			'k') : A2(
			$author$project$Charts$one,
			$elm$core$Maybe$Just(x),
			'');
	} else {
		return '—';
	}
};
var $author$project$Tokens$k = function (n) {
	return $author$project$Charts$thousands(
		$elm$core$Maybe$Just(n));
};
var $elm$html$Html$table = _VirtualDom_node('table');
var $elm$html$Html$td = _VirtualDom_node('td');
var $elm$html$Html$th = _VirtualDom_node('th');
var $author$project$Tokens$tone = F2(
	function (models, m) {
		return function (i) {
			return 'tm' + $elm$core$String$fromInt(i);
		}(
			A2(
				$elm$core$Basics$modBy,
				8,
				A2(
					$elm$core$Maybe$withDefault,
					0,
					A2(
						$elm$core$Dict$get,
						m,
						$elm$core$Dict$fromList(
							A2(
								$elm$core$List$indexedMap,
								F2(
									function (i, x) {
										return _Utils_Tuple2(x.at, i);
									}),
								models))))));
	});
var $elm$html$Html$tr = _VirtualDom_node('tr');
var $author$project$Tokens$routes = function (t) {
	return A2(
		$elm$html$Html$table,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('ttable')
			]),
		A2(
			$elm$core$List$cons,
			A2(
				$elm$html$Html$tr,
				_List_Nil,
				A2(
					$elm$core$List$map,
					function (h) {
						return A2(
							$elm$html$Html$th,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(h)
								]));
					},
					_List_fromArray(
						['model', 'effort', 'runs', 'tokens', 'ok', 'failed', 'points', 'tokens/pt']))),
			A2(
				$elm$core$List$map,
				function (r) {
					return A2(
						$elm$html$Html$tr,
						_List_Nil,
						_List_fromArray(
							[
								A2(
								$elm$html$Html$td,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class(
												'tkey ' + A2($author$project$Tokens$tone, t.bb, r.c2))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(r.c2)
											]))
									])),
								A2(
								$elm$html$Html$td,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(r.b2)
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('num')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(r.fc))
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('num')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$author$project$Tokens$k(r.dG))
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('num')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(r.cp))
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('num', true),
												_Utils_Tuple2('bad', r.b3 > 0)
											]))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(r.b3))
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('num')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(r.e$))
									])),
								A2(
								$elm$html$Html$td,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('num')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										(r.fp > 0) ? $author$project$Tokens$k(r.fp) : '—')
									]))
							]));
				},
				t.bE)));
};
var $author$project$Tokens$routing = function (mt) {
	if (!mt.$) {
		var t = mt.a;
		return $elm$core$List$isEmpty(t.bE) ? $elm$html$Html$text('') : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('metrics tokens')
				]),
			_List_fromArray(
				[
					A2(
					$author$project$Charts$panel,
					'Routing: model × effort, from agent runs',
					$author$project$Tokens$routes(t))
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $elm$core$Set$Set_elm_builtin = $elm$core$Basics$identity;
var $elm$core$Set$empty = $elm$core$Dict$empty;
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0;
		return A3($elm$core$Dict$insert, key, 0, dict);
	});
var $elm$core$Set$fromList = function (list) {
	return A3($elm$core$List$foldl, $elm$core$Set$insert, $elm$core$Set$empty, list);
};
var $elm$core$String$lines = _String_lines;
var $author$project$Chat$readable = $elm$core$List$filterMap(
	function (m) {
		if (A2($elm$core$String$startsWith, 'run: ', m.aR)) {
			return $elm$core$Maybe$Nothing;
		} else {
			if (A2($elm$core$String$startsWith, 'report: ', m.aR)) {
				var outcome = A2(
					$elm$core$Maybe$withDefault,
					'',
					A2(
						$elm$core$Maybe$map,
						A2(
							$elm$core$Basics$composeR,
							$elm$core$String$split('\u0022'),
							A2(
								$elm$core$Basics$composeR,
								$elm$core$List$head,
								$elm$core$Maybe$withDefault(''))),
						$elm$core$List$head(
							A2(
								$elm$core$List$drop,
								1,
								A2($elm$core$String$split, '\u0022outcome\u0022:\u0022', m.aR)))));
				var findings = $elm$core$String$trim(
					A2(
						$elm$core$String$join,
						'\u000A',
						A2(
							$elm$core$List$drop,
							1,
							$elm$core$String$lines(m.aR))));
				return $elm$core$Maybe$Just(
					_Utils_update(
						m,
						{
							aR: $elm$core$String$trim('report: ' + (outcome + ('\u000A' + findings)))
						}));
			} else {
				return $elm$core$Maybe$Just(m);
			}
		}
	});
var $elm$core$String$foldl = _String_foldl;
var $author$project$Chat$authorClass = function (name) {
	return 'ac' + $elm$core$String$fromInt(
		A2(
			$elm$core$Basics$modBy,
			8,
			A3(
				$elm$core$String$foldl,
				F2(
					function (c, h) {
						return A2(
							$elm$core$Basics$modBy,
							1000003,
							(h * 31) + $elm$core$Char$toCode(c));
					}),
				7,
				name)));
};
var $author$project$Chat$segments = function (s) {
	return A2(
		$elm$core$List$concatMap,
		function (line) {
			return _Utils_ap(
				A2(
					$elm$core$List$map,
					function (w) {
						return _Utils_Tuple2(
							A2($elm$core$String$startsWith, '@', w) && ($elm$core$String$length(w) > 1),
							w + ' ');
					},
					A2($elm$core$String$split, ' ', line)),
				_List_fromArray(
					[
						_Utils_Tuple2(false, '\u000A')
					]));
		},
		$elm$core$String$lines(s));
};
var $author$project$Notes$shortTime = function (t) {
	return ($elm$core$String$length(t) >= 16) ? (A3($elm$core$String$slice, 5, 10, t) + (' ' + A3($elm$core$String$slice, 11, 16, t))) : t;
};
var $author$project$Chat$row = F2(
	function (_goto, m) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('chatmsg')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('chathead'),
							$elm$html$Html$Events$onClick(
							_goto(m.bY))
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class(
									'author ' + $author$project$Chat$authorClass(m.bC))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(m.bC)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									'  ' + ($author$project$Notes$shortTime(m.cJ) + '  '))
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(m.bY)
								])),
							$elm$html$Html$text(' ' + m.W)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ctext chattext')
						]),
					A2(
						$elm$core$List$map,
						function (_v0) {
							var mention = _v0.a;
							var w = _v0.b;
							return mention ? A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('mention')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(w)
									])) : $elm$html$Html$text(w);
						},
						$author$project$Chat$segments(m.aR)))
				]));
	});
var $elm$core$Dict$sizeHelp = F2(
	function (n, dict) {
		sizeHelp:
		while (true) {
			if (dict.$ === -2) {
				return n;
			} else {
				var left = dict.d;
				var right = dict.e;
				var $temp$n = A2($elm$core$Dict$sizeHelp, n + 1, right),
					$temp$dict = left;
				n = $temp$n;
				dict = $temp$dict;
				continue sizeHelp;
			}
		}
	});
var $elm$core$Dict$size = function (dict) {
	return A2($elm$core$Dict$sizeHelp, 0, dict);
};
var $elm$core$Set$size = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$size(dict);
};
var $author$project$Chat$view = F2(
	function (_goto, all) {
		var ms = $author$project$Chat$readable(all);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('chat')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('chatsum dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$fromInt(
								$elm$core$List$length(ms)) + (' messages from ' + ($elm$core$String$fromInt(
								$elm$core$Set$size(
									$elm$core$Set$fromList(
										A2(
											$elm$core$List$map,
											function ($) {
												return $.bC;
											},
											ms)))) + ' authors')))
						])),
				A2(
					$elm$core$List$map,
					$author$project$Chat$row(_goto),
					ms)));
	});
var $author$project$Rings$Active = 3;
var $author$project$Rings$Band = 1;
var $author$project$Rings$Blocked = 4;
var $author$project$Rings$Deferred = 5;
var $author$project$Rings$Done = 0;
var $author$project$Rings$Goal = 1;
var $author$project$Rings$Mini = 3;
var $author$project$Rings$Ready = 6;
var $author$project$Rings$Ring = 0;
var $author$project$Rings$Task = 2;
var $author$project$Rings$Verified = 1;
var $author$project$Rings$Verifying = 2;
var $author$project$Rings$Waiting = 7;
var $elm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$elm$core$List$any,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, isOkay),
			list);
	});
var $author$project$Rings$Card = 2;
var $author$project$Rings$chain = F2(
	function (parent, id) {
		var up = F2(
			function (cur, acc) {
				up:
				while (true) {
					var _v0 = A2($elm$core$Dict$get, cur, parent);
					if (!_v0.$) {
						var p = _v0.a;
						if (A2($elm$core$List$member, p, acc)) {
							return acc;
						} else {
							var $temp$cur = p,
								$temp$acc = A2($elm$core$List$cons, p, acc);
							cur = $temp$cur;
							acc = $temp$acc;
							continue up;
						}
					} else {
						return acc;
					}
				}
			});
		return A2(
			up,
			id,
			_List_fromArray(
				[id]));
	});
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$member, key, dict);
	});
var $author$project$Rings$local = F2(
	function (kind, ids) {
		return $elm$core$List$filter(
			function (e) {
				return (e.fl === '') && (_Utils_eq(e.eB, kind) && (A2($elm$core$Set$member, e.Y, ids) && A2($elm$core$Set$member, e.al, ids)));
			});
	});
var $elm$core$Dict$map = F2(
	function (func, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				A2(func, key, value),
				A2($elm$core$Dict$map, func, left),
				A2($elm$core$Dict$map, func, right));
		}
	});
var $author$project$Rings$push = F2(
	function (k, v) {
		return A2(
			$elm$core$Dict$update,
			k,
			function (m) {
				return $elm$core$Maybe$Just(
					A2(
						$elm$core$List$cons,
						v,
						A2($elm$core$Maybe$withDefault, _List_Nil, m)));
			});
	});
var $author$project$Rings$split = F2(
	function (a, b) {
		split:
		while (true) {
			var _v0 = _Utils_Tuple2(a, b);
			if (_v0.a.b && _v0.b.b) {
				var _v1 = _v0.a;
				var x = _v1.a;
				var xs = _v1.b;
				var _v2 = _v0.b;
				var y = _v2.a;
				var ys = _v2.b;
				if (_Utils_eq(x, y)) {
					var $temp$a = xs,
						$temp$b = ys;
					a = $temp$a;
					b = $temp$b;
					continue split;
				} else {
					return $elm$core$Maybe$Just(
						_Utils_Tuple2(x, y));
				}
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}
	});
var $author$project$Rings$context = F2(
	function (beads, edges) {
		var ids = $elm$core$Set$fromList(
			A2(
				$elm$core$List$map,
				function ($) {
					return $.bo;
				},
				beads));
		var parent = A3(
			$elm$core$List$foldl,
			F2(
				function (e, d) {
					return A2($elm$core$Dict$member, e.Y, d) ? d : A3($elm$core$Dict$insert, e.Y, e.al, d);
				}),
			$elm$core$Dict$empty,
			A3($author$project$Rings$local, 'parent-child', ids, edges));
		var needs = A3(
			$elm$core$List$foldl,
			F2(
				function (_v1, d) {
					var x = _v1.a;
					var y = _v1.b;
					return A3($author$project$Rings$push, x, y, d);
				}),
			$elm$core$Dict$empty,
			A2(
				$elm$core$List$filterMap,
				function (e) {
					return A2(
						$author$project$Rings$split,
						A2($author$project$Rings$chain, parent, e.Y),
						A2($author$project$Rings$chain, parent, e.al));
				},
				A3($author$project$Rings$local, 'blocks', ids, edges)));
		var children = A2(
			$elm$core$Dict$map,
			F2(
				function (_v0, l) {
					return $elm$core$List$sort(l);
				}),
			A3(
				$elm$core$Dict$foldl,
				F3(
					function (c, p, d) {
						return A3($author$project$Rings$push, p, c, d);
					}),
				$elm$core$Dict$empty,
				parent));
		var rings = $elm$core$Set$fromList(
			A2(
				$elm$core$List$map,
				function ($) {
					return $.bo;
				},
				A2(
					$elm$core$List$filter,
					function (b) {
						return (b.eB === 'epic') && (A2($elm$core$List$member, 'ring', b.c0) && A2($elm$core$Dict$member, b.bo, children));
					},
					beads)));
		var roots = $elm$core$List$sort(
			A2(
				$elm$core$List$map,
				function ($) {
					return $.bo;
				},
				A2(
					$elm$core$List$filter,
					function (b) {
						return (!A2($elm$core$Dict$member, b.bo, parent)) && A2($elm$core$Dict$member, b.bo, children);
					},
					beads)));
		return _Utils_Tuple2(
			{a0: children, c3: needs, ac: parent, fa: rings},
			roots);
	});
var $author$project$Rings$arrows = F3(
	function (beads, edges, boxes) {
		var role = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b.M);
				},
				boxes));
		var _v0 = A2($author$project$Rings$context, beads, edges);
		var ctx = _v0.a;
		var cardOf = function (id) {
			return $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (c) {
						return _Utils_eq(
							A2($elm$core$Dict$get, c, role),
							$elm$core$Maybe$Just(2));
					},
					A2($author$project$Rings$chain, ctx.ac, id)));
		};
		var ends = function (e) {
			var _v2 = _Utils_Tuple2(
				cardOf(e.Y),
				cardOf(e.al));
			if ((!_v2.a.$) && (!_v2.b.$)) {
				var a = _v2.a.a;
				var b = _v2.b.a;
				return _Utils_eq(a, b) ? A2(
					$author$project$Rings$split,
					A2($author$project$Rings$chain, ctx.ac, e.Y),
					A2($author$project$Rings$chain, ctx.ac, e.al)) : $elm$core$Maybe$Just(
					_Utils_Tuple2(a, b));
			} else {
				return A2(
					$author$project$Rings$split,
					A2($author$project$Rings$chain, ctx.ac, e.Y),
					A2($author$project$Rings$chain, ctx.ac, e.al));
			}
		};
		return $elm$core$Set$toList(
			$elm$core$Set$fromList(
				A2(
					$elm$core$List$map,
					function (_v1) {
						var a = _v1.a;
						var b = _v1.b;
						return _Utils_Tuple2(b, a);
					},
					A2(
						$elm$core$List$filterMap,
						ends,
						A3(
							$author$project$Rings$local,
							'blocks',
							$elm$core$Set$fromList(
								$elm$core$Dict$keys(role)),
							edges)))));
	});
var $elm$html$Html$b = _VirtualDom_node('b');
var $author$project$Rings$bandHeadH = 86;
var $author$project$Rings$cardHeadH = 108;
var $elm$svg$Svg$trustedNode = _VirtualDom_nodeNS('http://www.w3.org/2000/svg');
var $elm$svg$Svg$circle = $elm$svg$Svg$trustedNode('circle');
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $elm$svg$Svg$Attributes$class = _VirtualDom_attribute('class');
var $author$project$Rings$clip = F2(
	function (n, s) {
		return (_Utils_cmp(
			$elm$core$String$length(s),
			n) > 0) ? (A2($elm$core$String$left, n - 1, s) + '…') : s;
	});
var $elm$svg$Svg$Attributes$cx = _VirtualDom_attribute('cx');
var $elm$svg$Svg$Attributes$cy = _VirtualDom_attribute('cy');
var $elm$svg$Svg$Attributes$d = _VirtualDom_attribute('d');
var $elm$svg$Svg$defs = $elm$svg$Svg$trustedNode('defs');
var $elm$svg$Svg$g = $elm$svg$Svg$trustedNode('g');
var $elm$svg$Svg$Attributes$height = _VirtualDom_attribute('height');
var $elm$svg$Svg$Attributes$id = _VirtualDom_attribute('id');
var $author$project$Rings$inside = F2(
	function (a, b) {
		return (_Utils_cmp(a.aC, b.aC) > -1) && ((_Utils_cmp(a.af, b.af) > -1) && ((_Utils_cmp(a.aC + a.e, b.aC + b.e) < 1) && (_Utils_cmp(a.af + a.E, b.af + b.E) < 1)));
	});
var $author$project$Rings$phaseName = function (p) {
	switch (p) {
		case 0:
			return 'done';
		case 1:
			return 'verified';
		case 2:
			return 'verifying';
		case 3:
			return 'active';
		case 4:
			return 'blocked';
		case 5:
			return 'deferred';
		case 6:
			return 'ready';
		default:
			return 'waiting';
	}
};
var $author$project$Rings$kept = F5(
	function (rings, phases, ph, beads, edges) {
		var phaseOk = function (id) {
			return $elm$core$List$isEmpty(phases) || A2(
				$elm$core$List$member,
				$author$project$Rings$phaseName(
					ph(id)),
				phases);
		};
		var _v0 = A2($author$project$Rings$context, beads, edges);
		var ctx = _v0.a;
		var roots = _v0.b;
		var inRing = function (id) {
			return $elm$core$List$isEmpty(rings) || A2(
				$elm$core$List$any,
				function (r) {
					return A2($elm$core$List$member, r, rings);
				},
				A2($author$project$Rings$chain, ctx.ac, id));
		};
		var walk = F2(
			function (id, acc) {
				var _v1 = A2($elm$core$Dict$get, id, ctx.a0);
				if (!_v1.$) {
					var ks = _v1.a;
					var inner = A3($elm$core$List$foldl, walk, acc, ks);
					return A2(
						$elm$core$List$any,
						function (k) {
							return A2($elm$core$Set$member, k, inner);
						},
						ks) ? A2($elm$core$Set$insert, id, inner) : inner;
				} else {
					return (inRing(id) && phaseOk(id)) ? A2($elm$core$Set$insert, id, acc) : acc;
				}
			});
		return A3($elm$core$List$foldl, walk, $elm$core$Set$empty, roots);
	});
var $author$project$Rings$Frame = 0;
var $author$project$Rings$flatten = F2(
	function (_v0, _v1) {
		var ox = _v0.a;
		var oy = _v0.b;
		var t = _v1;
		return A2(
			$elm$core$List$cons,
			{
				a1: !$elm$core$List$isEmpty(t.aK),
				E: t.E,
				bo: t.bo,
				M: t.M,
				e: t.e,
				aC: ox,
				af: oy
			},
			A2(
				$elm$core$List$concatMap,
				function (_v2) {
					var _v3 = _v2.a;
					var x = _v3.a;
					var y = _v3.b;
					var k = _v2.b;
					return A2(
						$author$project$Rings$flatten,
						_Utils_Tuple2(ox + x, oy + y),
						k);
				},
				t.aK));
	});
var $author$project$Rings$treeH = function (_v0) {
	var t = _v0;
	return t.E;
};
var $author$project$Rings$treeW = function (_v0) {
	var t = _v0;
	return t.e;
};
var $author$project$Rings$pack = F3(
	function (s, minW, rs) {
		var rowW = function (r) {
			return $elm$core$List$sum(
				A2($elm$core$List$map, $author$project$Rings$treeW, r)) + (s.ao * ($elm$core$List$length(r) - 1));
		};
		var w = A2(
			$elm$core$Basics$max,
			minW,
			A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2($elm$core$List$map, rowW, rs))) + (2 * s.aM));
		var rowH = function (r) {
			return A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2($elm$core$List$map, $author$project$Rings$treeH, r)));
		};
		var step = F2(
			function (r, _v2) {
				var y = _v2.a;
				var acc = _v2.b;
				return _Utils_Tuple2(
					(y + rowH(r)) + s.ap,
					function (l) {
						return _Utils_ap(l, acc);
					}(
						A3(
							$elm$core$List$foldl,
							F2(
								function (t, _v1) {
									var x = _v1.a;
									var l = _v1.b;
									return _Utils_Tuple2(
										(x + $author$project$Rings$treeW(t)) + s.ao,
										A2(
											$elm$core$List$cons,
											_Utils_Tuple2(
												_Utils_Tuple2(x, y),
												t),
											l));
								}),
							_Utils_Tuple2(
								((w - rowW(r)) / 2) | 0,
								_List_Nil),
							r).b));
			});
		var _v0 = A3(
			$elm$core$List$foldl,
			step,
			_Utils_Tuple2(s.aT, _List_Nil),
			rs);
		var yEnd = _v0.a;
		var kids = _v0.b;
		return _Utils_Tuple2(
			_Utils_Tuple2(w, (yEnd - s.ap) + s.aG),
			kids);
	});
var $author$project$Rings$chunks = F2(
	function (n, ts) {
		return $elm$core$List$isEmpty(ts) ? _List_Nil : A2(
			$elm$core$List$cons,
			A2($elm$core$List$take, n, ts),
			A2(
				$author$project$Rings$chunks,
				n,
				A2($elm$core$List$drop, n, ts)));
	});
var $author$project$Rings$treeId = function (_v0) {
	var t = _v0;
	return t.bo;
};
var $author$project$Rings$rows = F3(
	function (ctx, perRow, ts) {
		var sibs = $elm$core$Set$fromList(
			A2($elm$core$List$map, $author$project$Rings$treeId, ts));
		var deps = function (x) {
			return A2(
				$elm$core$List$filter,
				function (y) {
					return (!_Utils_eq(y, x)) && A2($elm$core$Set$member, y, sibs);
				},
				A2(
					$elm$core$Maybe$withDefault,
					_List_Nil,
					A2($elm$core$Dict$get, x, ctx.c3)));
		};
		var pass = function (level) {
			return A3(
				$elm$core$List$foldl,
				F2(
					function (t, acc) {
						var x = $author$project$Rings$treeId(t);
						return A3(
							$elm$core$Dict$insert,
							x,
							A3(
								$elm$core$List$foldl,
								F2(
									function (y, m) {
										return A2(
											$elm$core$Basics$max,
											m,
											1 + A2(
												$elm$core$Maybe$withDefault,
												0,
												A2($elm$core$Dict$get, y, acc)));
									}),
								0,
								deps(x)),
							acc);
					}),
				level,
				ts);
		};
		var _final = A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, l) {
					return pass(l);
				}),
			$elm$core$Dict$fromList(
				A2(
					$elm$core$List$map,
					function (t) {
						return _Utils_Tuple2(
							$author$project$Rings$treeId(t),
							0);
					},
					ts)),
			ts);
		var deepest = A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$maximum(
				$elm$core$Dict$values(_final)));
		return A2(
			$elm$core$List$concatMap,
			$author$project$Rings$chunks(
				A2($elm$core$Basics$max, 1, perRow)),
			A2(
				$elm$core$List$filter,
				A2($elm$core$Basics$composeL, $elm$core$Basics$not, $elm$core$List$isEmpty),
				A2(
					$elm$core$List$map,
					function (l) {
						return A2(
							$elm$core$List$filter,
							function (t) {
								return _Utils_eq(
									A2(
										$elm$core$Dict$get,
										$author$project$Rings$treeId(t),
										_final),
									$elm$core$Maybe$Just(l));
							},
							ts);
					},
					A2($elm$core$List$range, 0, deepest))));
	});
var $author$project$Rings$Tree = $elm$core$Basics$identity;
var $author$project$Rings$cardW = 300;
var $author$project$Rings$leafH = 112;
var $author$project$Rings$miniH = 62;
var $author$project$Rings$miniW = 138;
var $author$project$Rings$spacing = function (role) {
	switch (role) {
		case 0:
			return {aG: 0, ao: 0, ap: 48, aM: 0, aw: 1, aT: 0};
		case 1:
			return {aG: 26, ao: 26, ap: 46, aM: 24, aw: 2, aT: $author$project$Rings$bandHeadH + 20};
		case 2:
			return {aG: 22, ao: 12, ap: 24, aM: 22, aw: 2, aT: $author$project$Rings$cardHeadH + 14};
		default:
			return {aG: 0, ao: 0, ap: 0, aM: 0, aw: 1, aT: 0};
	}
};
var $author$project$Rings$widen = F2(
	function (w, _v0) {
		var t = _v0;
		return ((t.M === 1) && (_Utils_cmp(w, t.e) > 0)) ? _Utils_update(
			t,
			{
				aK: A2(
					$elm$core$List$map,
					function (_v1) {
						var _v2 = _v1.a;
						var x = _v2.a;
						var y = _v2.b;
						var k = _v1.b;
						return _Utils_Tuple2(
							_Utils_Tuple2(x + (((w - t.e) / 2) | 0), y),
							k);
					},
					t.aK),
				e: w
			}) : t;
	});
var $author$project$Rings$tree = F3(
	function (ctx, parentRole, id) {
		var _v0 = A2($elm$core$Dict$get, id, ctx.a0);
		if (!_v0.$) {
			var ks = _v0.a;
			var role = A2($elm$core$Set$member, id, ctx.fa) ? 1 : (A2(
				$elm$core$List$any,
				function (k) {
					return A2($elm$core$Set$member, k, ctx.fa);
				},
				ks) ? 0 : 2);
			var s = $author$project$Rings$spacing(role);
			var kids = A2(
				$elm$core$List$map,
				A2($author$project$Rings$tree, ctx, role),
				ks);
			var widest = A2(
				$elm$core$Maybe$withDefault,
				0,
				$elm$core$List$maximum(
					A2($elm$core$List$map, $author$project$Rings$treeW, kids)));
			var _v1 = A3(
				$author$project$Rings$pack,
				s,
				(role === 2) ? $author$project$Rings$cardW : 0,
				A3(
					$author$project$Rings$rows,
					ctx,
					s.aw,
					A2(
						$elm$core$List$map,
						$author$project$Rings$widen(widest),
						kids)));
			var _v2 = _v1.a;
			var w = _v2.a;
			var h = _v2.b;
			var placed = _v1.b;
			return {E: h, bo: id, aK: placed, M: role, e: w};
		} else {
			return (parentRole === 2) ? {E: $author$project$Rings$miniH, bo: id, aK: _List_Nil, M: 3, e: $author$project$Rings$miniW} : {E: $author$project$Rings$leafH, bo: id, aK: _List_Nil, M: 2, e: $author$project$Rings$cardW};
		}
	});
var $author$project$Rings$layout = F2(
	function (beads, edges) {
		var s = {aG: 16, ao: 26, ap: 30, aM: 16, aw: 1, aT: 16};
		var _v0 = A2($author$project$Rings$context, beads, edges);
		var ctx = _v0.a;
		var roots = _v0.b;
		var _v1 = A3(
			$author$project$Rings$pack,
			s,
			0,
			A3(
				$author$project$Rings$rows,
				ctx,
				s.aw,
				A2(
					$elm$core$List$map,
					A2($author$project$Rings$tree, ctx, 0),
					roots)));
		var _v2 = _v1.a;
		var w = _v2.a;
		var h = _v2.b;
		var kids = _v1.b;
		return {
			S: A2(
				$elm$core$List$concatMap,
				function (_v3) {
					var at = _v3.a;
					var t = _v3.b;
					return A2($author$project$Rings$flatten, at, t);
				},
				kids),
			E: h,
			e: w
		};
	});
var $author$project$Rings$lines = F3(
	function (n, k, s) {
		var step = F2(
			function (word, _v1) {
				var cur = _v1.a;
				var done = _v1.b;
				return (cur === '') ? _Utils_Tuple2(word, done) : ((_Utils_cmp(
					($elm$core$String$length(cur) + 1) + $elm$core$String$length(word),
					n) < 1) ? _Utils_Tuple2(cur + (' ' + word), done) : _Utils_Tuple2(
					word,
					A2($elm$core$List$cons, cur, done)));
			});
		var _v0 = A3(
			$elm$core$List$foldl,
			step,
			_Utils_Tuple2('', _List_Nil),
			$elm$core$String$words(s));
		var last = _v0.a;
		var rest = _v0.b;
		var all = A2(
			$elm$core$List$filter,
			$elm$core$Basics$neq(''),
			$elm$core$List$reverse(
				A2($elm$core$List$cons, last, rest)));
		return (_Utils_cmp(
			$elm$core$List$length(all),
			k) > 0) ? _Utils_ap(
			A2($elm$core$List$take, k - 1, all),
			_List_fromArray(
				[
					A2(
					$author$project$Rings$clip,
					n,
					A2(
						$elm$core$String$join,
						' ',
						A2($elm$core$List$drop, k - 1, all)))
				])) : A2(
			$elm$core$List$map,
			$author$project$Rings$clip(n),
			all);
	});
var $elm$svg$Svg$marker = $elm$svg$Svg$trustedNode('marker');
var $elm$svg$Svg$Attributes$markerEnd = _VirtualDom_attribute('marker-end');
var $elm$svg$Svg$Attributes$markerHeight = _VirtualDom_attribute('markerHeight');
var $elm$svg$Svg$Attributes$markerWidth = _VirtualDom_attribute('markerWidth');
var $author$project$Calendar$monthName = function (m) {
	switch (m) {
		case 1:
			return 'Jan';
		case 2:
			return 'Feb';
		case 3:
			return 'Mar';
		case 4:
			return 'Apr';
		case 5:
			return 'May';
		case 6:
			return 'Jun';
		case 7:
			return 'Jul';
		case 8:
			return 'Aug';
		case 9:
			return 'Sep';
		case 10:
			return 'Oct';
		case 11:
			return 'Nov';
		default:
			return 'Dec';
	}
};
var $author$project$Rings$num = $elm$core$String$fromInt;
var $elm$svg$Svg$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$svg$Svg$Events$onMouseOut = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseout',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$svg$Svg$Events$onMouseOver = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseover',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$svg$Svg$Attributes$orient = _VirtualDom_attribute('orient');
var $author$project$Rings$panel = F4(
	function (select, problems, plan, ph) {
		var problem = function (p) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('rk-problem'),
						$elm$html$Html$Events$onClick(
						select(
							A2(
								$elm$core$Maybe$withDefault,
								'',
								$elm$core$List$head(p.bD))))
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rk-kind')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(p.eB)
							])),
						$elm$html$Html$text(' ' + p.aR)
					]));
		};
		var inPhase = function (p) {
			return A2(
				$elm$core$List$filter,
				function (b) {
					return _Utils_eq(
						ph(b.bo),
						p);
				},
				A2($elm$core$List$map, $elm$core$Tuple$first, plan));
		};
		var containers = A2(
			$elm$core$List$map,
			A2(
				$elm$core$Basics$composeR,
				$elm$core$Tuple$first,
				function ($) {
					return $.bo;
				}),
			A2($elm$core$List$filter, $elm$core$Tuple$second, plan));
		var completed = A2(
			$elm$core$List$take,
			50,
			A2(
				$elm$core$List$sortBy,
				function (b) {
					return -A2($elm$core$Maybe$withDefault, 0, b.d0);
				},
				inPhase(0)));
		var card = F2(
			function (p, b) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class(
							'rk-q ' + $author$project$Rings$phaseName(p)),
							$elm$html$Html$Events$onClick(
							select(b.bo))
						]),
					_Utils_ap(
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('id')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(b.bo)
											])),
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('dim')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(
												(b.a_ === '') ? '' : ('  @' + b.a_))
											]))
									])),
								A2(
								$elm$html$Html$div,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(b.W)
									]))
							]),
						((!p) && (b.cG !== '')) ? _List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('rk-reason')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(b.cG)
									]))
							]) : _List_Nil));
			});
		var lane = F3(
			function (p, name, beads) {
				return $elm$core$List$isEmpty(beads) ? _List_Nil : A2(
					$elm$core$List$cons,
					A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rk-lane')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								name + (' (' + ($author$project$Rings$num(
									$elm$core$List$length(beads)) + ')')))
							])),
					A2(
						$elm$core$List$map,
						card(p),
						beads));
			});
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rk-panel')
				]),
			_Utils_ap(
				$elm$core$List$isEmpty(problems) ? _List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rk-lane ok')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Audit: clean')
							]))
					]) : A2(
					$elm$core$List$cons,
					A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rk-lane bad')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'Audit: ' + ($author$project$Rings$num(
									$elm$core$List$length(problems)) + ' problems'))
							])),
					A2($elm$core$List$map, problem, problems)),
				_Utils_ap(
					A3(
						lane,
						3,
						'Active now',
						inPhase(3)),
					_Utils_ap(
						A3(
							lane,
							2,
							'Under verification',
							inPhase(2)),
						_Utils_ap(
							A3(
								lane,
								1,
								'Verified, to land',
								inPhase(1)),
							_Utils_ap(
								A3(
									lane,
									4,
									'Blocked',
									inPhase(4)),
								_Utils_ap(
									A3(
										lane,
										6,
										'Ready',
										A2(
											$elm$core$List$filter,
											function (b) {
												return !A2($elm$core$List$member, b.bo, containers);
											},
											inPhase(6))),
									A3(lane, 0, 'Completed', completed))))))));
	});
var $elm$svg$Svg$path = $elm$svg$Svg$trustedNode('path');
var $author$project$Rings$phase = F2(
	function (byId, b) {
		var closed = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				false,
				A2(
					$elm$core$Maybe$map,
					function (x) {
						return _Utils_eq(x.cn, $author$project$Types$Closed);
					},
					A2($elm$core$Dict$get, id, byId)));
		};
		if (_Utils_eq(b.cn, $author$project$Types$Closed)) {
			return 0;
		} else {
			if (A2($elm$core$List$member, 'stage:verified', b.c0)) {
				return 1;
			} else {
				if (A2($elm$core$List$member, 'stage:verifying', b.c0)) {
					return 2;
				} else {
					var _v0 = b.cn;
					switch (_v0.$) {
						case 1:
							return 3;
						case 2:
							return 4;
						case 3:
							return 5;
						case 4:
							return 5;
						case 0:
							return A2(
								$elm$core$List$all,
								function (d) {
									return (d.eB !== 'blocks') || closed(d.eV);
								},
								b.cN) ? 6 : 7;
						default:
							return 7;
					}
				}
			}
		}
	});
var $elm$svg$Svg$Attributes$r = _VirtualDom_attribute('r');
var $elm$svg$Svg$rect = $elm$svg$Svg$trustedNode('rect');
var $elm$svg$Svg$Attributes$refX = _VirtualDom_attribute('refX');
var $elm$svg$Svg$Attributes$refY = _VirtualDom_attribute('refY');
var $elm$svg$Svg$Attributes$rx = _VirtualDom_attribute('rx');
var $elm$svg$Svg$Attributes$style = _VirtualDom_attribute('style');
var $elm$svg$Svg$svg = $elm$svg$Svg$trustedNode('svg');
var $elm$svg$Svg$text = $elm$virtual_dom$VirtualDom$text;
var $elm$svg$Svg$Attributes$textAnchor = _VirtualDom_attribute('text-anchor');
var $elm$svg$Svg$text_ = $elm$svg$Svg$trustedNode('text');
var $author$project$Rings$tierName = function (t) {
	switch (t) {
		case 0:
			return 'ring';
		case 1:
			return 'goal';
		default:
			return 'task';
	}
};
var $elm$core$Set$union = F2(
	function (_v0, _v1) {
		var dict1 = _v0;
		var dict2 = _v1;
		return A2($elm$core$Dict$union, dict1, dict2);
	});
var $elm$svg$Svg$Attributes$viewBox = _VirtualDom_attribute('viewBox');
var $elm$svg$Svg$Attributes$width = _VirtualDom_attribute('width');
var $elm$svg$Svg$Attributes$x = _VirtualDom_attribute('x');
var $elm$svg$Svg$Attributes$y = _VirtualDom_attribute('y');
var $author$project$Rings$view = F6(
	function (filter, select, sel, problems, beads, edges) {
		var when = F2(
			function (cond, name) {
				return cond ? name : '';
			});
		var txt = F4(
			function (x, y, c, s) {
				return A2(
					$elm$svg$Svg$text_,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$author$project$Rings$num(x)),
							$elm$svg$Svg$Attributes$y(
							$author$project$Rings$num(y)),
							$elm$svg$Svg$Attributes$class(c)
						]),
					_List_fromArray(
						[
							$elm$svg$Svg$text(s)
						]));
			});
		var rect = F3(
			function (b, rx, cls) {
				return A2(
					$elm$svg$Svg$rect,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$author$project$Rings$num(b.aC)),
							$elm$svg$Svg$Attributes$y(
							$author$project$Rings$num(b.af)),
							$elm$svg$Svg$Attributes$width(
							$author$project$Rings$num(b.e)),
							$elm$svg$Svg$Attributes$height(
							$author$project$Rings$num(b.E)),
							$elm$svg$Svg$Attributes$rx(rx),
							$elm$svg$Svg$Attributes$class(cls)
						]),
					_List_Nil);
			});
		var pill = F4(
			function (x, y, label, cls) {
				var w = (7 * $elm$core$String$length(label)) + 14;
				return _List_fromArray(
					[
						A2(
						$elm$svg$Svg$rect,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x(
								$author$project$Rings$num(x)),
								$elm$svg$Svg$Attributes$y(
								$author$project$Rings$num(y - 13)),
								$elm$svg$Svg$Attributes$width(
								$author$project$Rings$num(w)),
								$elm$svg$Svg$Attributes$height('18'),
								$elm$svg$Svg$Attributes$rx('9'),
								$elm$svg$Svg$Attributes$class(cls)
							]),
						_List_Nil),
						A4(txt, x + 7, y, cls + '-t', label)
					]);
			});
		var on = function (chosen) {
			return chosen ? ' on' : '';
		};
		var localNeeds = A3(
			$author$project$Rings$local,
			'blocks',
			$elm$core$Set$fromList(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.bo;
					},
					beads)),
			edges);
		var needed = A3(
			$elm$core$List$foldl,
			F2(
				function (e, d) {
					return A3($author$project$Rings$push, e.Y, e.al, d);
				}),
			$elm$core$Dict$empty,
			localNeeds);
		var isMini = function (b) {
			return b.M === 3;
		};
		var full = A2($author$project$Rings$layout, beads, edges);
		var filtering = !($elm$core$List$isEmpty(filter.fa) && $elm$core$List$isEmpty(filter.e_));
		var strip = A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rk-strip')
				]),
			_Utils_ap(
				A2(
					$elm$core$List$map,
					function (p) {
						return A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class(
									'rk-key ' + ($author$project$Rings$phaseName(p) + on(
										A2(
											$elm$core$List$member,
											$author$project$Rings$phaseName(p),
											filter.e_)))),
									$elm$html$Html$Events$onClick(
									filter.fn(
										$author$project$Rings$phaseName(p)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$Rings$phaseName(p))
								]));
					},
					_List_fromArray(
						[0, 1, 2, 3, 6, 7, 5, 4])),
				filtering ? _List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rk-clear'),
								$elm$html$Html$Events$onClick(filter.d$)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('clear ✕')
							]))
					]) : _List_Nil));
		var dependents = A3(
			$elm$core$List$foldl,
			F2(
				function (e, d) {
					return A3($author$project$Rings$push, e.al, e.Y, d);
				}),
			$elm$core$Dict$empty,
			localNeeds);
		var day = function (ms) {
			var c = $author$project$Calendar$civil((ms / 86400000) | 0);
			return $author$project$Calendar$monthName(c.bN) + (' ' + $author$project$Rings$num(c.bf));
		};
		var children = A3(
			$elm$core$List$foldl,
			F2(
				function (e, d) {
					return A3($author$project$Rings$push, e.al, e.Y, d);
				}),
			$elm$core$Dict$empty,
			A3(
				$author$project$Rings$local,
				'parent-child',
				$elm$core$Set$fromList(
					A2(
						$elm$core$List$map,
						function ($) {
							return $.bo;
						},
						full.S)),
				edges));
		var kidsOf = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				_List_Nil,
				A2($elm$core$Dict$get, id, children));
		};
		var subtree = function (id) {
			return A2(
				$elm$core$List$cons,
				id,
				A2(
					$elm$core$List$concatMap,
					subtree,
					kidsOf(id)));
		};
		var leavesOf = function (id) {
			return A2(
				$elm$core$List$filter,
				function (k) {
					return $elm$core$List$isEmpty(
						kidsOf(k));
				},
				subtree(id));
		};
		var touches = F2(
			function (set, id) {
				return A2(
					$elm$core$List$any,
					function (k) {
						return A2($elm$core$Set$member, k, set);
					},
					subtree(id));
			});
		var byId = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b);
				},
				beads));
		var ph = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				7,
				A2(
					$elm$core$Maybe$map,
					$author$project$Rings$phase(byId),
					A2($elm$core$Dict$get, id, byId)));
		};
		var l = function () {
			if (filtering) {
				var keep = A5($author$project$Rings$kept, filter.fa, filter.e_, ph, beads, edges);
				return A2(
					$author$project$Rings$layout,
					A2(
						$elm$core$List$filter,
						function (b) {
							return A2($elm$core$Set$member, b.bo, keep);
						},
						beads),
					edges);
			} else {
				return full;
			}
		}();
		var drawnArrows = A3($author$project$Rings$arrows, beads, edges, l.S);
		var shown = function (id) {
			var _v0 = _Utils_Tuple2(
				ph(id),
				kidsOf(id));
			if (_v0.b.b) {
				var p = _v0.a;
				var ks = _v0.b;
				return (((p === 6) || (p === 7)) && A2(
					$elm$core$List$any,
					function (k) {
						return A2(
							$elm$core$List$member,
							shown(k),
							_List_fromArray(
								[3, 2, 1]));
					},
					ks)) ? 3 : p;
			} else {
				var p = _v0.a;
				return p;
			}
		};
		var tagsOf = function (id) {
			return A2(
				$elm$core$String$join,
				' ',
				A2(
					$elm$core$List$map,
					function (x) {
						return '#' + x;
					},
					A2(
						$elm$core$Maybe$withDefault,
						_List_Nil,
						A2(
							$elm$core$Maybe$map,
							A2(
								$elm$core$Basics$composeR,
								function ($) {
									return $.c0;
								},
								$elm$core$List$filter(
									function (x) {
										return (x !== 'ring') && (!A2(
											$elm$core$List$any,
											function (k) {
												return A2($elm$core$String$startsWith, k, x);
											},
											_List_fromArray(
												['weight:', 'complexity:', 'outcome:', 'stage:'])));
									})),
							A2($elm$core$Dict$get, id, byId)))));
		};
		var titleOf = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.W;
					},
					A2($elm$core$Dict$get, id, byId)));
		};
		var who = function (id) {
			var _v26 = A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.a_;
				},
				A2($elm$core$Dict$get, id, byId));
			if (!_v26.$) {
				var a = _v26.a;
				return (a === '') ? '' : (' @' + a);
			} else {
				return '';
			}
		};
		var boxPhase = function (id) {
			var ks = kidsOf(id);
			return ((!$elm$core$List$isEmpty(ks)) && A2(
				$elm$core$List$all,
				function (k) {
					return !boxPhase(k);
				},
				ks)) ? 0 : shown(id);
		};
		var progress = function (id) {
			var ks = kidsOf(id);
			return $author$project$Rings$num(
				$elm$core$List$length(
					A2(
						$elm$core$List$filter,
						function (k) {
							return !boxPhase(k);
						},
						ks))) + ('/' + $author$project$Rings$num(
				$elm$core$List$length(ks)));
		};
		var boxAt = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b);
				},
				full.S));
		var drawn = function (ids) {
			return A2(
				$elm$core$List$map,
				function ($) {
					return $.bo;
				},
				A2(
					$elm$core$List$sortBy,
					function (b) {
						return _Utils_Tuple2(b.af, b.aC);
					},
					A2(
						$elm$core$List$filterMap,
						function (k) {
							return A2($elm$core$Dict$get, k, boxAt);
						},
						ids)));
		};
		var leavesIn = function (id) {
			var _v1 = drawn(
				kidsOf(id));
			if (!_v1.b) {
				return _List_fromArray(
					[id]);
			} else {
				var ks = _v1;
				return A2($elm$core$List$concatMap, leavesIn, ks);
			}
		};
		var taskRows = function (id) {
			return $elm$core$List$length(
				leavesIn(id));
		};
		var stack = F2(
			function (row, ids) {
				return A3(
					$elm$core$List$foldl,
					F2(
						function (k, _v25) {
							var r = _v25.a;
							var acc = _v25.b;
							return _Utils_Tuple2(
								r + taskRows(k),
								_Utils_ap(
									acc,
									A2(cellsAt, r, k)));
						}),
					_Utils_Tuple2(row, _List_Nil),
					ids).b;
			});
		var cellsAt = F2(
			function (row, id) {
				var _v22 = A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.M;
					},
					A2($elm$core$Dict$get, id, boxAt));
				_v22$2:
				while (true) {
					if (!_v22.$) {
						switch (_v22.a) {
							case 1:
								var _v23 = _v22.a;
								return A2(
									$elm$core$List$cons,
									_Utils_Tuple3(0, row, id),
									A2(cellsUnder, row, id));
							case 2:
								var _v24 = _v22.a;
								return A2(
									$elm$core$List$cons,
									_Utils_Tuple3(1, row, id),
									A2(
										$elm$core$List$indexedMap,
										F2(
											function (i, t) {
												return _Utils_Tuple3(2, row + i, t);
											}),
										leavesIn(id)));
							default:
								break _v22$2;
						}
					} else {
						break _v22$2;
					}
				}
				return A2(cellsUnder, row, id);
			});
		var cellsUnder = F2(
			function (row, id) {
				return A2(
					stack,
					row,
					drawn(
						kidsOf(id)));
			});
		var beadsOf = function (id) {
			return A2(
				$elm$core$List$filterMap,
				function (k) {
					return A2($elm$core$Dict$get, k, byId);
				},
				subtree(id));
		};
		var schedule = function (id) {
			var bs = beadsOf(id);
			var open = A2(
				$elm$core$List$filter,
				function (x) {
					return !_Utils_eq(x.cn, $author$project$Types$Closed);
				},
				bs);
			var eta = $elm$core$List$isEmpty(open) ? A2(
				$elm$core$Maybe$map,
				function (m) {
					return 'done ' + day(m);
				},
				$elm$core$List$maximum(
					A2(
						$elm$core$List$filterMap,
						function ($) {
							return $.d0;
						},
						bs))) : A2(
				$elm$core$Maybe$map,
				function (m) {
					return 'ETA ' + day(m);
				},
				$elm$core$List$maximum(
					A2(
						$elm$core$List$filterMap,
						function ($) {
							return $.ee;
						},
						open)));
			var starts = A2(
				$elm$core$List$map,
				function (x) {
					var _v21 = x.ee;
					if (!_v21.$) {
						var d = _v21.a;
						return A2($elm$core$Basics$min, x.d4, d - (x.eg * 60000));
					} else {
						return x.d4;
					}
				},
				bs);
			return A2(
				$elm$core$String$join,
				' · ',
				A2(
					$elm$core$List$filter,
					$elm$core$Basics$neq(''),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$core$Maybe$withDefault,
							'',
							A2(
								$elm$core$Maybe$map,
								function (m) {
									return 'Start ' + day(m);
								},
								$elm$core$List$minimum(starts))),
						_List_fromArray(
							[
								A2($elm$core$Maybe$withDefault, 'ETA none', eta)
							]))));
		};
		var stats = function (id) {
			var pts = $elm$core$List$sum(
				A2(
					$elm$core$List$map,
					$author$project$Types$weightOf,
					beadsOf(id)));
			var leaves = A2(
				$elm$core$List$filter,
				$elm$core$Basics$neq(id),
				leavesOf(id));
			var doneLeaves = A2(
				$elm$core$List$filter,
				function (k) {
					return !ph(k);
				},
				leaves);
			var ptsDone = $elm$core$List$sum(
				A2(
					$elm$core$List$filterMap,
					function (k) {
						return A2(
							$elm$core$Maybe$map,
							$author$project$Types$weightOf,
							A2($elm$core$Dict$get, k, byId));
					},
					doneLeaves));
			return $author$project$Rings$num(
				$elm$core$List$length(doneLeaves)) + ('/' + ($author$project$Rings$num(
				$elm$core$List$length(leaves)) + (' tasks · ' + ($author$project$Rings$num(ptsDone) + ('/' + ($author$project$Rings$num(pts) + ' pts'))))));
		};
		var bands = A2(
			$elm$core$List$sortBy,
			function (b) {
				return _Utils_Tuple2(b.af, b.aC);
			},
			A2(
				$elm$core$List$filter,
				function (b) {
					return b.M === 1;
				},
				full.S));
		var badge = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, b) {
						return _Utils_Tuple2(
							b.bo,
							'R' + $author$project$Rings$num(i));
					}),
				bands));
		var ringBadge = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				'',
				A2($elm$core$Dict$get, id, badge));
		};
		var at = $elm$core$Dict$fromList(
			A2(
				$elm$core$List$map,
				function (b) {
					return _Utils_Tuple2(b.bo, b);
				},
				l.S));
		var arrowHead = A2(
			$elm$svg$Svg$defs,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$svg$Svg$marker,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$id('rk-arrow'),
							$elm$svg$Svg$Attributes$viewBox('0 0 10 10'),
							$elm$svg$Svg$Attributes$refX('9'),
							$elm$svg$Svg$Attributes$refY('5'),
							$elm$svg$Svg$Attributes$markerWidth('6'),
							$elm$svg$Svg$Attributes$markerHeight('6'),
							$elm$svg$Svg$Attributes$orient('auto')
						]),
					_List_fromArray(
						[
							A2(
							$elm$svg$Svg$path,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$d('M0,0 L10,5 L0,10 z'),
									$elm$svg$Svg$Attributes$class('rk-arrowhead')
								]),
							_List_Nil)
						]))
				]));
		var _v2 = A2($author$project$Rings$context, beads, edges);
		var ctxAll = _v2.a;
		var roots = _v2.b;
		var ringDepth = function (id) {
			return $elm$core$List$length(
				A2(
					$elm$core$List$filter,
					function (c) {
						return A2($elm$core$Set$member, c, ctxAll.fa);
					},
					A2($author$project$Rings$chain, ctxAll.ac, id))) - 1;
		};
		var ringCols = A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function (b) {
						return ringDepth(b.bo) + 1;
					},
					bands)));
		var column = F2(
			function (tier, id) {
				switch (tier) {
					case 0:
						return ringDepth(id) + 1;
					case 1:
						return ringCols + 1;
					default:
						return ringCols + 2;
				}
			});
		var cell = function (_v19) {
			var tier = _v19.a;
			var row = _v19.b;
			var id = _v19.c;
			var _v17 = function () {
				if (!tier) {
					return _Utils_Tuple3(
						ringBadge(id) + (' · ' + (titleOf(id) + (' · ' + (progress(id) + ' goals done')))),
						ringBadge(id),
						filter.fo(id));
				} else {
					return _Utils_Tuple3(
						id + (': ' + (titleOf(id) + (' [' + ($author$project$Rings$phaseName(
							boxPhase(id)) + (']' + who(id)))))),
						'',
						select(id));
				}
			}();
			var tip = _v17.a;
			var label = _v17.b;
			var act = _v17.c;
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class(
						'rk-hc ' + ($author$project$Rings$tierName(tier) + (' ' + ($author$project$Rings$phaseName(
							boxPhase(id)) + on(
							A2($elm$core$List$member, id, filter.fa) || _Utils_eq(
								sel,
								$elm$core$Maybe$Just(id))))))),
						A2(
						$elm$html$Html$Attributes$style,
						'grid-column',
						$author$project$Rings$num(
							A2(column, tier, id))),
						A2(
						$elm$html$Html$Attributes$style,
						'grid-row',
						$author$project$Rings$num(row) + (' / span ' + $author$project$Rings$num(
							taskRows(id)))),
						$elm$html$Html$Attributes$title(tip),
						$elm$html$Html$Events$onClick(act)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(label)
					]));
		};
		var step = F2(
			function (dir, x) {
				return A2(
					$elm$core$List$concatMap,
					function (a) {
						return A2(
							$elm$core$List$concatMap,
							subtree,
							A2(
								$elm$core$Maybe$withDefault,
								_List_Nil,
								A2($elm$core$Dict$get, a, dir)));
					},
					A2($author$project$Rings$chain, ctxAll.ac, x));
			});
		var closure = F3(
			function (dir, frontier, seen) {
				closure:
				while (true) {
					if (!frontier.b) {
						return seen;
					} else {
						var x = frontier.a;
						var rest = frontier.b;
						var _new = A2(
							$elm$core$List$filter,
							function (k) {
								return !A2($elm$core$Set$member, k, seen);
							},
							A2(step, dir, x));
						var $temp$dir = dir,
							$temp$frontier = _Utils_ap(_new, rest),
							$temp$seen = A3($elm$core$List$foldl, $elm$core$Set$insert, seen, _new);
						dir = $temp$dir;
						frontier = $temp$frontier;
						seen = $temp$seen;
						continue closure;
					}
				}
			});
		var reach = F2(
			function (dir, src) {
				var first = A2(
					$elm$core$List$concatMap,
					step(dir),
					src);
				return A3(
					closure,
					dir,
					first,
					$elm$core$Set$fromList(first));
			});
		var cells = A2(
			stack,
			1,
			drawn(roots));
		var ofTier = function (t) {
			return A2(
				$elm$core$List$filterMap,
				function (_v16) {
					var tier = _v16.a;
					var id = _v16.c;
					return _Utils_eq(tier, t) ? $elm$core$Maybe$Just(
						boxPhase(id)) : $elm$core$Maybe$Nothing;
				},
				cells);
		};
		var summary = F2(
			function (label, t) {
				var ps = ofTier(t);
				var n = function (p) {
					return $elm$core$List$length(
						A2(
							$elm$core$List$filter,
							$elm$core$Basics$eq(p),
							ps));
				};
				var parts = A2(
					$elm$core$List$filterMap,
					function (p) {
						return (n(p) > 0) ? $elm$core$Maybe$Just(
							$author$project$Rings$num(
								n(p)) + (' ' + $author$project$Rings$phaseName(p))) : $elm$core$Maybe$Nothing;
					},
					_List_fromArray(
						[0, 1, 2, 3, 6, 7, 5, 4]));
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rk-hsum'),
							$elm$html$Html$Attributes$title(
							label + (': ' + A2($elm$core$String$join, ', ', parts)))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(label + ' '),
							A2(
							$elm$html$Html$b,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$Rings$num(
										n(0) + n(1)) + ('/' + $author$project$Rings$num(
										$elm$core$List$length(ps))))
								]))
						]));
			});
		var stripe = A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rk-hier')
				]),
			_List_fromArray(
				[
					A2(summary, 'Rings', 0),
					A2(summary, 'Goals', 1),
					A2(summary, 'Tasks', 2),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rk-htrack'),
							A2(
							$elm$html$Html$Attributes$style,
							'grid-template-columns',
							A2($elm$core$String$repeat, ringCols, '26px ') + '14px 10px'),
							A2(
							$elm$html$Html$Attributes$style,
							'grid-template-rows',
							'repeat(' + ($author$project$Rings$num(
								$elm$core$List$length(
									ofTier(2))) + ', minmax(0, 1fr))'))
						]),
					A2($elm$core$List$map, cell, cells))
				]));
		var _v4 = function () {
			var _v5 = _Utils_Tuple2(filter.eu, sel);
			if (!_v5.a.$) {
				var h = _v5.a.a;
				return _Utils_Tuple3(
					$elm$core$Set$fromList(
						subtree(h)),
					A2(
						reach,
						needed,
						subtree(h)),
					A2(
						reach,
						dependents,
						subtree(h)));
			} else {
				if (!_v5.b.$) {
					var _v6 = _v5.a;
					var s = _v5.b.a;
					return _Utils_Tuple3(
						$elm$core$Set$fromList(
							subtree(s)),
						$elm$core$Set$empty,
						A2(
							reach,
							dependents,
							subtree(s)));
				} else {
					var _v7 = _v5.a;
					var _v8 = _v5.b;
					return _Utils_Tuple3($elm$core$Set$empty, $elm$core$Set$empty, $elm$core$Set$empty);
				}
			}
		}();
		var source = _v4.a;
		var up = _v4.b;
		var down = _v4.c;
		var flows = function (_v15) {
			var need = _v15.a;
			var needing = _v15.b;
			return (A2(
				touches,
				A2($elm$core$Set$union, source, down),
				need) && A2(touches, down, needing)) || (A2(touches, up, need) && A2(
				touches,
				A2($elm$core$Set$union, source, up),
				needing));
		};
		var link = function (_v14) {
			var need = _v14.a;
			var needing = _v14.b;
			var _v11 = _Utils_Tuple2(
				A2($elm$core$Dict$get, need, at),
				A2($elm$core$Dict$get, needing, at));
			if ((!_v11.a.$) && (!_v11.b.$)) {
				var a = _v11.a.a;
				var b = _v11.b.a;
				if (A2($author$project$Rings$inside, a, b) || A2($author$project$Rings$inside, b, a)) {
					return _List_Nil;
				} else {
					var _v12 = _Utils_Tuple2(b.aC + ((b.e / 2) | 0), b.af);
					var x2 = _v12.a;
					var y2 = _v12.b;
					var _v13 = _Utils_Tuple2(a.aC + ((a.e / 2) | 0), a.af + a.E);
					var x1 = _v13.a;
					var y1 = _v13.b;
					var bend = A3(
						$elm$core$Basics$clamp,
						16,
						80,
						($elm$core$Basics$abs(y2 - y1) / 2) | 0);
					return _List_fromArray(
						[
							A2(
							$elm$svg$Svg$path,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$d(
									'M' + ($author$project$Rings$num(x1) + (',' + ($author$project$Rings$num(y1) + (' C' + ($author$project$Rings$num(x1) + (',' + ($author$project$Rings$num(y1 + bend) + (' ' + ($author$project$Rings$num(x2) + (',' + ($author$project$Rings$num(y2 - bend) + (' ' + ($author$project$Rings$num(x2) + (',' + $author$project$Rings$num(y2)))))))))))))))),
									$elm$svg$Svg$Attributes$class(
									'rk-edge ' + ($author$project$Rings$phaseName(
										ph(need)) + A2(
										when,
										flows(
											_Utils_Tuple2(need, needing)),
										' flow'))),
									$elm$svg$Svg$Attributes$markerEnd('url(#rk-arrow)')
								]),
							_List_Nil)
						]);
				}
			} else {
				return _List_Nil;
			}
		};
		var onPath = function (id) {
			return A2($elm$core$Set$member, id, source) || (A2($elm$core$Set$member, id, up) || A2($elm$core$Set$member, id, down));
		};
		var group = F3(
			function (b, cls, body) {
				return A2(
					$elm$svg$Svg$g,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$class(
								_Utils_ap(
									cls,
									_Utils_ap(
										A2(
											when,
											(!_Utils_eq(filter.eu, $elm$core$Maybe$Nothing)) && ((b.M !== 1) && onPath(b.bo)),
											' onpath'),
										_Utils_eq(
											sel,
											$elm$core$Maybe$Just(b.bo)) ? ' current' : ''))),
								$elm$svg$Svg$Events$onClick(
								select(b.bo)),
								$elm$svg$Svg$Events$onMouseOver(
								filter.bn(
									$elm$core$Maybe$Just(b.bo))),
								$elm$svg$Svg$Events$onMouseOut(
								filter.bn($elm$core$Maybe$Nothing))
							]),
						_Utils_eq(
							sel,
							$elm$core$Maybe$Just(b.bo)) ? _List_fromArray(
							[
								$elm$svg$Svg$Attributes$id('sel')
							]) : _List_Nil),
					body);
			});
		var drawBand = function (b) {
			var count = F2(
				function (p, name) {
					var _v10 = $elm$core$List$length(
						A2(
							$elm$core$List$filter,
							function (k) {
								return _Utils_eq(
									boxPhase(k),
									p);
							},
							kidsOf(b.bo)));
					if (!_v10) {
						return _List_Nil;
					} else {
						var n = _v10;
						return _List_fromArray(
							[
								$author$project$Rings$num(n) + (' ' + name)
							]);
					}
				});
			var meta = A2(
				$elm$core$String$join,
				' · ',
				A2(
					$elm$core$List$cons,
					progress(b.bo) + ' goals done',
					A2(
						$elm$core$List$cons,
						stats(b.bo),
						_Utils_ap(
							A2(count, 3, 'active'),
							_Utils_ap(
								A2(count, 2, 'verifying'),
								_Utils_ap(
									A2(count, 1, 'verified'),
									A2(count, 4, 'blocked')))))));
			return A3(
				group,
				b,
				'rk-band ' + $author$project$Rings$phaseName(
					boxPhase(b.bo)),
				_List_fromArray(
					[
						A3(rect, b, '12', 'rk-band-bg'),
						A2(
						$elm$svg$Svg$rect,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x(
								$author$project$Rings$num(b.aC)),
								$elm$svg$Svg$Attributes$y(
								$author$project$Rings$num(b.af)),
								$elm$svg$Svg$Attributes$width(
								$author$project$Rings$num(b.e)),
								$elm$svg$Svg$Attributes$height(
								$author$project$Rings$num($author$project$Rings$bandHeadH)),
								$elm$svg$Svg$Attributes$rx('12'),
								$elm$svg$Svg$Attributes$class('rk-band-head')
							]),
						_List_Nil),
						A2(
						$elm$svg$Svg$rect,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x(
								$author$project$Rings$num(b.aC + 16)),
								$elm$svg$Svg$Attributes$y(
								$author$project$Rings$num(b.af + 13)),
								$elm$svg$Svg$Attributes$width('56'),
								$elm$svg$Svg$Attributes$height('40'),
								$elm$svg$Svg$Attributes$rx('9'),
								$elm$svg$Svg$Attributes$class('rk-badge')
							]),
						_List_Nil),
						A2(
						$elm$svg$Svg$text_,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x(
								$author$project$Rings$num(b.aC + 44)),
								$elm$svg$Svg$Attributes$y(
								$author$project$Rings$num(b.af + 40)),
								$elm$svg$Svg$Attributes$class('rk-badge-t'),
								$elm$svg$Svg$Attributes$textAnchor('middle')
							]),
						_List_fromArray(
							[
								$elm$svg$Svg$text(
								A2(
									$elm$core$Maybe$withDefault,
									'R',
									A2($elm$core$Dict$get, b.bo, badge)))
							])),
						A4(
						txt,
						b.aC + 86,
						b.af + 29,
						'rk-band-title',
						A2(
							$author$project$Rings$clip,
							((b.e - 110) / 10) | 0,
							titleOf(b.bo))),
						A4(
						txt,
						b.aC + 86,
						b.af + 49,
						'rk-band-meta',
						A2(
							$author$project$Rings$clip,
							((b.e - 110) / 6) | 0,
							b.bo + (' · ' + ($author$project$Rings$phaseName(
								boxPhase(b.bo)) + (' · ' + meta))))),
						A4(
						txt,
						b.aC + 86,
						b.af + 68,
						'rk-band-when',
						A2(
							$author$project$Rings$clip,
							((b.e - 110) / 6) | 0,
							A2(
								$elm$core$String$join,
								'   ',
								A2(
									$elm$core$List$filter,
									$elm$core$Basics$neq(''),
									_List_fromArray(
										[
											schedule(b.bo),
											tagsOf(b.bo)
										])))))
					]));
		};
		var drawCard = function (b) {
			var title = A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, s) {
						return A4(txt, b.aC + 14, (b.af + 44) + (17 * i), 'rk-ctitle', s);
					}),
				A3(
					$author$project$Rings$lines,
					((b.e - 28) / 7) | 0,
					2,
					titleOf(b.bo)));
			var sub = b.a1 ? _List_fromArray(
				[
					A2(
					$elm$svg$Svg$rect,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$author$project$Rings$num(b.aC + 10)),
							$elm$svg$Svg$Attributes$y(
							$author$project$Rings$num(b.af + $author$project$Rings$cardHeadH)),
							$elm$svg$Svg$Attributes$width(
							$author$project$Rings$num(b.e - 20)),
							$elm$svg$Svg$Attributes$height(
							$author$project$Rings$num((b.E - $author$project$Rings$cardHeadH) - 10)),
							$elm$svg$Svg$Attributes$rx('8'),
							$elm$svg$Svg$Attributes$class('rk-sub')
						]),
					_List_Nil)
				]) : _List_Nil;
			var idEnd = (b.aC + 14) + (8 * $elm$core$String$length(b.bo));
			var facts = _List_fromArray(
				[
					A4(
					txt,
					b.aC + 14,
					b.af + 81,
					'rk-tags',
					A2(
						$author$project$Rings$clip,
						((b.e - 28) / 6) | 0,
						tagsOf(b.bo))),
					A4(
					txt,
					b.aC + 14,
					b.af + 98,
					'rk-when',
					A2(
						$author$project$Rings$clip,
						((b.e - 28) / 6) | 0,
						b.a1 ? (stats(b.bo) + (' · ' + schedule(b.bo))) : ($author$project$Rings$phaseName(
							boxPhase(b.bo)) + (' · ' + schedule(b.bo)))))
				]);
			var bead = A2($elm$core$Dict$get, b.bo, byId);
			var owner = A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.a_;
					},
					bead));
			var prio = A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function (x) {
						return 'P' + $author$project$Rings$num(x.e3);
					},
					bead));
			var head = A2(
				$elm$core$List$cons,
				A4(txt, b.aC + 14, b.af + 23, 'rk-cid', b.bo),
				A2(
					$elm$core$List$cons,
					A4(txt, idEnd + 8, b.af + 23, 'rk-prio', prio),
					_Utils_ap(
						b.a1 ? A4(
							pill,
							idEnd + 36,
							b.af + 23,
							progress(b.bo),
							'rk-mods') : _List_Nil,
						(owner === '') ? _List_Nil : A4(
							pill,
							((b.aC + b.e) - (7 * ($elm$core$String$length(owner) + 1))) - 28,
							b.af + 23,
							'@' + owner,
							'rk-owner'))));
			return A3(
				group,
				b,
				'rk-card ' + $author$project$Rings$phaseName(
					boxPhase(b.bo)),
				A2(
					$elm$core$List$cons,
					A3(rect, b, '10', 'rk-card-bg'),
					_Utils_ap(
						head,
						_Utils_ap(
							title,
							_Utils_ap(facts, sub)))));
		};
		var drawMini = function (b) {
			var due = A2(
				$elm$core$Maybe$withDefault,
				'',
				A2(
					$elm$core$Maybe$map,
					function (m) {
						return day(m) + ' ';
					},
					A2(
						$elm$core$Maybe$andThen,
						function ($) {
							return $.ee;
						},
						A2($elm$core$Dict$get, b.bo, byId))));
			return A3(
				group,
				b,
				'rk-mini ' + $author$project$Rings$phaseName(
					ph(b.bo)),
				_List_fromArray(
					[
						A3(rect, b, '7', 'rk-mini-bg'),
						A2(
						$elm$svg$Svg$circle,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$cx(
								$author$project$Rings$num(b.aC + 11)),
								$elm$svg$Svg$Attributes$cy(
								$author$project$Rings$num(b.af + 14)),
								$elm$svg$Svg$Attributes$r('4'),
								$elm$svg$Svg$Attributes$class('rk-dot')
							]),
						_List_Nil),
						A4(
						txt,
						b.aC + 20,
						b.af + 18,
						'rk-mid',
						A2($author$project$Rings$clip, ((b.e - 26) / 7) | 0, b.bo)),
						A4(
						txt,
						b.aC + 9,
						b.af + 34,
						'rk-mtitle',
						A2(
							$author$project$Rings$clip,
							((b.e - 16) / 6) | 0,
							titleOf(b.bo))),
						A4(
						txt,
						b.aC + 9,
						b.af + 51,
						'rk-mtags',
						A2(
							$author$project$Rings$clip,
							((b.e - 16) / 6) | 0,
							_Utils_ap(
								due,
								tagsOf(b.bo))))
					]));
		};
		var draw = function (b) {
			var _v9 = b.M;
			switch (_v9) {
				case 0:
					return _List_Nil;
				case 1:
					return _List_fromArray(
						[
							drawBand(b)
						]);
				case 2:
					return _List_fromArray(
						[
							drawCard(b)
						]);
				default:
					return _List_fromArray(
						[
							drawMini(b)
						]);
			}
		};
		return $elm$core$List$isEmpty(full.S) ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dtitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('No plan yet')
						])),
					A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text('Make epics, add children with parent-child, and label each ring epic `ring`. See the gebed-pm skill, Rings.')
						]))
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rings')
				]),
			_List_fromArray(
				[
					stripe,
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rk-pane'),
							$elm$html$Html$Attributes$id('rkpane')
						]),
					_List_fromArray(
						[
							strip,
							$elm$core$List$isEmpty(l.S) ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('empty rk-none')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dtitle')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Nothing matches the filter')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('rk-clear'),
											$elm$html$Html$Events$onClick(filter.d$)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('clear ✕')
										]))
								])) : A2(
							$elm$svg$Svg$svg,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$viewBox(
									'0 0 ' + ($author$project$Rings$num(l.e) + (' ' + $author$project$Rings$num(l.E)))),
									$elm$svg$Svg$Attributes$width('100%'),
									$elm$svg$Svg$Attributes$style(
									'max-width: ' + ($author$project$Rings$num(l.e) + 'px')),
									$elm$svg$Svg$Attributes$class(
									'rk-svg' + (A2(
										when,
										A2($elm$core$List$any, flows, drawnArrows),
										' flowing') + A2(
										when,
										!_Utils_eq(filter.eu, $elm$core$Maybe$Nothing),
										' pathing')))
								]),
							A2(
								$elm$core$List$cons,
								arrowHead,
								_Utils_ap(
									A2(
										$elm$core$List$concatMap,
										draw,
										A2(
											$elm$core$List$filter,
											A2($elm$core$Basics$composeL, $elm$core$Basics$not, isMini),
											l.S)),
									_Utils_ap(
										A2(
											$elm$core$List$concatMap,
											link,
											A2(
												$elm$core$List$filter,
												A2($elm$core$Basics$composeL, $elm$core$Basics$not, flows),
												drawnArrows)),
										_Utils_ap(
											A2(
												$elm$core$List$concatMap,
												link,
												A2($elm$core$List$filter, flows, drawnArrows)),
											A2(
												$elm$core$List$concatMap,
												draw,
												A2($elm$core$List$filter, isMini, l.S)))))))
						])),
					A4(
					$author$project$Rings$panel,
					select,
					problems,
					A2(
						$elm$core$List$filterMap,
						function (b) {
							return A2(
								$elm$core$Maybe$map,
								function (x) {
									return _Utils_Tuple2(x, b.a1);
								},
								A2($elm$core$Dict$get, b.bo, byId));
						},
						full.S),
					ph)
				]));
	});
var $author$project$Tokens$beads = F3(
	function (select, sel, t) {
		return A2(
			$elm$html$Html$table,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('ttable')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$tr,
					_List_Nil,
					A2(
						$elm$core$List$map,
						function (h) {
							return A2(
								$elm$html$Html$th,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(h)
									]));
						},
						_List_fromArray(
							['bead', 'runs', 'tokens', 'tries', 'outcome']))),
				A2(
					$elm$core$List$map,
					function (b) {
						return A2(
							$elm$html$Html$tr,
							_Utils_ap(
								_List_fromArray(
									[
										$elm$html$Html$Attributes$classList(
										_List_fromArray(
											[
												_Utils_Tuple2('trow', true),
												_Utils_Tuple2(
												'current',
												_Utils_eq(
													sel,
													$elm$core$Maybe$Just(b.bo)))
											])),
										$elm$html$Html$Events$onClick(
										select(b.bo))
									]),
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(b.bo)) ? _List_fromArray(
									[
										$elm$html$Html$Attributes$id('sel')
									]) : _List_Nil),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$td,
									_List_Nil,
									_List_fromArray(
										[
											A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('id')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(b.bo)
												])),
											$elm$html$Html$text(
											' ' + A2($elm$core$String$left, 34, b.W))
										])),
									A2(
									$elm$html$Html$td,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('num')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(b.fc))
										])),
									A2(
									$elm$html$Html$td,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('num')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Tokens$k(b.dG))
										])),
									A2(
									$elm$html$Html$td,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$classList(
											_List_fromArray(
												[
													_Utils_Tuple2('num', true),
													_Utils_Tuple2('bad', b.bX > 1)
												]))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(b.bX))
										])),
									A2(
									$elm$html$Html$td,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('tout ' + b.ce)
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(b.ce)
										]))
								]));
					},
					t.cA)));
	});
var $author$project$Tokens$burn = function (t) {
	var legend = A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('tlegend')
			]),
		A2(
			$elm$core$List$map,
			function (m) {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class(
							'tkey ' + A2($author$project$Tokens$tone, t.bb, m.at))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(m.at)
						]));
			},
			t.bb));
	var days = $elm$core$List$reverse(
		A2(
			$elm$core$List$take,
			14,
			$elm$core$List$reverse(
				$elm$core$Dict$toList(
					A3(
						$elm$core$List$foldr,
						F2(
							function (d, acc) {
								return A3(
									$elm$core$Dict$update,
									d.bf,
									function (l) {
										return $elm$core$Maybe$Just(
											A2(
												$elm$core$List$cons,
												d,
												A2($elm$core$Maybe$withDefault, _List_Nil, l)));
									},
									acc);
							}),
						$elm$core$Dict$empty,
						t.dZ)))));
	var top = A2(
		$elm$core$Basics$max,
		1,
		A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					A2(
						$elm$core$Basics$composeR,
						$elm$core$Tuple$second,
						A2(
							$elm$core$Basics$composeR,
							$elm$core$List$map(
								function ($) {
									return $.dG;
								}),
							$elm$core$List$sum)),
					days))));
	return A2(
		$elm$html$Html$div,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('bars small')
					]),
				A2(
					$elm$core$List$map,
					function (_v0) {
						var day = _v0.a;
						var ds = _v0.b;
						var sum = $elm$core$List$sum(
							A2(
								$elm$core$List$map,
								function ($) {
									return $.dG;
								},
								ds));
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barcol'),
									$elm$html$Html$Attributes$title(
									day + (': ' + $author$project$Tokens$k(sum)))
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('barnum')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Tokens$k(sum))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('tstack'),
											A2(
											$elm$html$Html$Attributes$style,
											'height',
											$elm$core$String$fromInt(((100 * sum) / top) | 0) + '%')
										]),
									A2(
										$elm$core$List$map,
										function (d) {
											return A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class(
														'tseg ' + A2($author$project$Tokens$tone, t.bb, d.c2)),
														A2(
														$elm$html$Html$Attributes$style,
														'flex-grow',
														$elm$core$String$fromInt(d.dG)),
														$elm$html$Html$Attributes$title(
														d.c2 + (': ' + $author$project$Tokens$k(d.dG)))
													]),
												_List_Nil);
										},
										ds)),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('barlabel')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											A2($elm$core$String$dropLeft, 5, day))
										]))
								]));
					},
					days)),
				legend
			]));
};
var $author$project$Tokens$pct = F2(
	function (part, whole) {
		return (whole <= 0) ? 0 : (((100 * part) / whole) | 0);
	});
var $author$project$Tokens$epics = F2(
	function (titleOf, t) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('outcomes')
				]),
			A2(
				$elm$core$List$map,
				function (_v0) {
					var e = _v0.a;
					var n = _v0.b;
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('outrow')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('outname'),
										$elm$html$Html$Attributes$title(e)
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										A2(
											$elm$core$String$left,
											26,
											titleOf(e)))
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('outtrack')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('outfill tkind'),
												A2(
												$elm$html$Html$Attributes$style,
												'width',
												$elm$core$String$fromInt(
													A2(
														$author$project$Tokens$pct,
														n,
														A2($elm$core$Basics$max, 1, t.aU))) + '%')
											]),
										_List_Nil)
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('dim')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$author$project$Tokens$k(n))
									]))
							]));
				},
				A2(
					$elm$core$List$filter,
					function (_v1) {
						var n = _v1.b;
						return n > 0;
					},
					t.cB)));
	});
var $author$project$Tokens$kinds = function (t) {
	var u = t.dJ;
	var row = F2(
		function (name, n) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('outrow')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('outname')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(name)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('outtrack')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('outfill tkind'),
										A2(
										$elm$html$Html$Attributes$style,
										'width',
										$elm$core$String$fromInt(
											A2(
												$author$project$Tokens$pct,
												n,
												A2($elm$core$Basics$max, 1, t.aU))) + '%')
									]),
								_List_Nil)
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$author$project$Tokens$k(n))
							]))
					]));
		});
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('outcomes')
			]),
		_List_fromArray(
			[
				A2(row, 'input', u.c$),
				A2(row, 'output', u.da),
				A2(row, 'cache write', u.cD),
				A2(row, 'cache read', u.cC)
			]));
};
var $author$project$Charts$kpi = F4(
	function (tone, label, value, note) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('kpi ' + tone),
					$elm$html$Html$Attributes$title(note)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('kpival')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(value)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('kpilabel')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(label)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('kpinote')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(note)
						]))
				]));
	});
var $author$project$Tokens$kpis = function (t) {
	var points = $elm$core$List$sum(
		A2(
			$elm$core$List$map,
			function ($) {
				return $.e$;
			},
			t.bE));
	var _v0 = t.dL;
	var wasted = _v0.a;
	var wasteBeads = _v0.b;
	var _v1 = t.ci;
	var cents = _v1.b;
	return _List_fromArray(
		[
			A4(
			$author$project$Charts$kpi,
			'',
			'tokens',
			$author$project$Tokens$k(t.aU),
			'every run on a bead, all kinds'),
			A4(
			$author$project$Charts$kpi,
			(t.bZ >= 50) ? 'good' : 'warn',
			'cache hit',
			$elm$core$String$fromInt(t.bZ) + '%',
			'cache read of all input read'),
			A4(
			$author$project$Charts$kpi,
			(wasted > 0) ? 'bad' : 'good',
			'waste',
			$elm$core$String$fromInt(
				A2($author$project$Tokens$pct, wasted, t.aU)) + '%',
			$author$project$Tokens$k(wasted) + (' tokens on ' + ($elm$core$String$fromInt(wasteBeads) + ' failed or retried beads'))),
			A4(
			$author$project$Charts$kpi,
			'',
			'tokens / point',
			(points > 0) ? $author$project$Tokens$k((t.aU / points) | 0) : '—',
			$elm$core$String$fromInt(points) + ' points done'),
			A4(
			$author$project$Charts$kpi,
			'',
			'reported cost',
			(cents > 0) ? ('$' + $elm$core$String$fromFloat(cents / 100)) : '—',
			'costCents the agents reported')
		]);
};
var $author$project$Tokens$view = F4(
	function (titleOf, select, sel, mt) {
		if (mt.$ === 1) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('empty')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('loading tokens…')
					]));
		} else {
			var t = mt.a;
			return ((!t.aU) && (!t.ci.a)) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('empty')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dtitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('No tokens measured yet')
							])),
						A2(
						$elm$html$Html$div,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Hand work to a subagent with bead:<repo>/<id> in its description: the gebed hook writes a run: comment with its model, effort and tokens by kind.')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Agents without the hook send tokens in gebed_report.')
							]))
					])) : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('metrics tokens')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('kpis')
							]),
						$author$project$Tokens$kpis(t)),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('mgrid')
							]),
						_List_fromArray(
							[
								A2(
								$author$project$Charts$panel,
								'Burn per day, by model',
								$author$project$Tokens$burn(t)),
								A2(
								$author$project$Charts$panel,
								'Tokens by kind',
								$author$project$Tokens$kinds(t)),
								A2(
								$author$project$Charts$panel,
								'Routing: model × effort',
								$author$project$Tokens$routes(t)),
								A2(
								$author$project$Charts$panel,
								'Where tokens went: top beads',
								A3($author$project$Tokens$beads, select, sel, t)),
								A2(
								$author$project$Charts$panel,
								'By epic',
								A2($author$project$Tokens$epics, titleOf, t))
							]))
					]));
		}
	});
var $author$project$Widgets$dueText = function (b) {
	return $elm$core$String$isEmpty(b.bh) ? '' : A2($elm$core$String$dropLeft, 5, b.bh);
};
var $author$project$Widgets$prioName = function (p) {
	switch (p) {
		case 0:
			return 'critical';
		case 1:
			return 'high';
		case 2:
			return 'medium';
		case 3:
			return 'low';
		default:
			return 'backlog';
	}
};
var $author$project$Widgets$prioBadge = function (b) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class(
				'prio p' + $elm$core$String$fromInt(b.e3)),
				$elm$html$Html$Attributes$title(
				$author$project$Widgets$prioName(b.e3))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(
				'P' + $elm$core$String$fromInt(b.e3))
			]));
};
var $author$project$Widgets$card = F3(
	function (select, sel, b) {
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				_Utils_eq(
					sel,
					$elm$core$Maybe$Just(b.bo)) ? _List_fromArray(
					[
						$elm$html$Html$Attributes$id('sel')
					]) : _List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('card', true),
								_Utils_Tuple2(
								'current',
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(b.bo))),
								_Utils_Tuple2('isepic', b.eB === 'epic')
							])),
						$elm$html$Html$Events$onClick(
						select(b.bo))
					])),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('cardtop')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(b.bo)
								])),
							$author$project$Widgets$prioBadge(b),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('kind')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(b.eB)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ctitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.W)
						])),
					($elm$core$List$isEmpty(b.c0) && $elm$core$List$isEmpty(b.cQ)) ? $elm$html$Html$text('') : $author$project$Widgets$chips(b),
					function () {
					var _v0 = b.fb;
					if (!_v0.$) {
						var r = _v0.a;
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('cardrun'),
									$elm$html$Html$Attributes$title('latest agent run: ' + r.dQ)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									'⚙ ' + A2(
										$elm$core$String$join,
										' · ',
										A2(
											$elm$core$List$filter,
											$elm$core$Basics$neq(''),
											_List_fromArray(
												[r.c2, r.b2]))))
								]));
					} else {
						return $elm$html$Html$text('');
					}
				}(),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('cardfoot')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$isEmpty(b.a_) ? '' : ('@' + b.a_))
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$isEmpty(b.bh) ? '' : ('due ' + $author$project$Widgets$dueText(b)))
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(
									(b.d8 > 0) ? ('⛓ ' + $elm$core$String$fromInt(b.d8)) : '')
								]))
						]))
				]));
	});
var $author$project$Charts$column = F3(
	function (select, sel, col) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('col st-' + col.aE)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('colhead')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('colname')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(col.W)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('colcount')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(
										$elm$core$List$length(col.bD)))
								]))
						])),
					$elm$core$String$isEmpty(col.aL) ? $elm$html$Html$text('') : A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('colnote')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(col.aL)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('cards')
						]),
					$elm$core$List$isEmpty(col.bD) ? _List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('colempty')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('nothing here')
								]))
						]) : A2(
						$elm$core$List$map,
						A2($author$project$Widgets$card, select, sel),
						col.bD))
				]));
	});
var $author$project$Charts$viewBoard = F3(
	function (select, sel, cols) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('kanban')
				]),
			A2(
				$elm$core$List$map,
				A2($author$project$Charts$column, select, sel),
				cols));
	});
var $author$project$Charts$selAttr = F2(
	function (sel, id) {
		return _Utils_eq(
			sel,
			$elm$core$Maybe$Just(id)) ? _List_fromArray(
			[
				$elm$html$Html$Attributes$id('sel')
			]) : _List_Nil;
	});
var $author$project$Widgets$statusClass = function (s) {
	switch (s.$) {
		case 0:
			return 'open';
		case 1:
			return 'doing';
		case 2:
			return 'blocked';
		case 5:
			return 'done';
		default:
			return 'other';
	}
};
var $author$project$Charts$statusText = function (s) {
	switch (s.$) {
		case 1:
			return 'doing';
		case 0:
			return 'open';
		case 2:
			return 'blocked';
		case 5:
			return 'done';
		default:
			return 'other';
	}
};
var $author$project$Charts$child = F3(
	function (select, sel, b) {
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				A2($author$project$Charts$selAttr, sel, b.bo),
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('echild', true),
								_Utils_Tuple2(
								'current',
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(b.bo)))
							])),
						$elm$html$Html$Events$onClick(
						select(b.bo))
					])),
			_List_fromArray(
				[
					$author$project$Widgets$prioBadge(b),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('id')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.bo)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class(
							'status st-' + $author$project$Widgets$statusClass(b.cn))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Charts$statusText(b.cn))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ltitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.W)
						]))
				]));
	});
var $author$project$Charts$epicBlock = F3(
	function (select, sel, g) {
		var seg = F2(
			function (cls, n) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('seg ' + cls),
							A2(
							$elm$html$Html$Attributes$style,
							'flex',
							$elm$core$String$fromInt(n))
						]),
					_List_Nil);
			});
		var count = function (s) {
			return $elm$core$List$length(
				A2(
					$elm$core$List$filter,
					function (b) {
						return _Utils_eq(b.cn, s);
					},
					g.a0));
		};
		var _v0 = $author$project$Agile$progress(g.a0);
		var done = _v0.a;
		var total = _v0.b;
		var pct = (!total) ? 0 : (((100 * done) / total) | 0);
		var head = function () {
			var _v1 = g.bI;
			if (!_v1.$) {
				var e = _v1.a;
				return A2(
					$elm$html$Html$div,
					_Utils_ap(
						A2($author$project$Charts$selAttr, sel, e.bo),
						_List_fromArray(
							[
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('epichead', true),
										_Utils_Tuple2(
										'current',
										_Utils_eq(
											sel,
											$elm$core$Maybe$Just(e.bo)))
									])),
								$elm$html$Html$Events$onClick(
								select(e.bo))
							])),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(e.bo)
								])),
							$author$project$Widgets$prioBadge(e),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('etitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(e.W)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('epct')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(pct) + ('%  ' + ($elm$core$String$fromInt(done) + ('/' + $elm$core$String$fromInt(total)))))
								]))
						]));
			} else {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('epichead noepic')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('etitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('No epic')
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('epct')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(total) + ' beads')
								]))
						]));
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('epic')
				]),
			_List_fromArray(
				[
					head,
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('bar-stack')
						]),
					_List_fromArray(
						[
							A2(
							seg,
							'done',
							count($author$project$Types$Closed)),
							A2(
							seg,
							'doing',
							count($author$project$Types$InProgress)),
							A2(
							seg,
							'blocked',
							count($author$project$Types$Blocked)),
							A2(
							seg,
							'open',
							count($author$project$Types$Open))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('echildren')
						]),
					A2(
						$elm$core$List$map,
						A2($author$project$Charts$child, select, sel),
						g.a0))
				]));
	});
var $author$project$Charts$viewEpics = F3(
	function (select, sel, groups) {
		return $elm$core$List$isEmpty(groups) ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dtitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('No epics yet')
						])),
					A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text('Make a bead of kind epic, then press SPC e e on a bead to put it in the epic.')
						]))
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('epics')
				]),
			A2(
				$elm$core$List$map,
				A2($author$project$Charts$epicBlock, select, sel),
				groups));
	});
var $author$project$Charts$chartH = 160;
var $author$project$Charts$chartW = 560;
var $author$project$Charts$f2 = function (x) {
	return $elm$core$String$fromFloat(
		$elm$core$Basics$round(x * 10) / 10);
};
var $elm$svg$Svg$line = $elm$svg$Svg$trustedNode('line');
var $elm$svg$Svg$Attributes$points = _VirtualDom_attribute('points');
var $elm$svg$Svg$polyline = $elm$svg$Svg$trustedNode('polyline');
var $elm$svg$Svg$Attributes$x1 = _VirtualDom_attribute('x1');
var $elm$svg$Svg$Attributes$x2 = _VirtualDom_attribute('x2');
var $elm$svg$Svg$Attributes$y1 = _VirtualDom_attribute('y1');
var $elm$svg$Svg$Attributes$y2 = _VirtualDom_attribute('y2');
var $author$project$Charts$burnup = function (f) {
	var top = A2(
		$elm$core$Basics$max,
		1,
		A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.dI;
					},
					f.dM))));
	var y = function (v) {
		return ($author$project$Charts$chartH - 20) - ((v / top) * ($author$project$Charts$chartH - 40));
	};
	var n = $elm$core$List$length(f.dM);
	var x = function (i) {
		return 40 + ((i * ($author$project$Charts$chartW - 60)) / A2($elm$core$Basics$max, 1, n - 1));
	};
	var points = function (sel) {
		return A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$indexedMap,
				F2(
					function (i, w) {
						return $author$project$Charts$f2(
							x(i)) + (',' + $author$project$Charts$f2(
							y(
								sel(w))));
					}),
				f.dM));
	};
	return A2(
		$elm$svg$Svg$svg,
		_List_fromArray(
			[
				$elm$svg$Svg$Attributes$width(
				$elm$core$String$fromFloat($author$project$Charts$chartW)),
				$elm$svg$Svg$Attributes$height(
				$elm$core$String$fromFloat($author$project$Charts$chartH)),
				$elm$svg$Svg$Attributes$class('svgchart')
			]),
		_List_fromArray(
			[
				A2(
				$elm$svg$Svg$line,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x1('40'),
						$elm$svg$Svg$Attributes$y1(
						$author$project$Charts$f2($author$project$Charts$chartH - 20)),
						$elm$svg$Svg$Attributes$x2(
						$author$project$Charts$f2($author$project$Charts$chartW - 20)),
						$elm$svg$Svg$Attributes$y2(
						$author$project$Charts$f2($author$project$Charts$chartH - 20)),
						$elm$svg$Svg$Attributes$class('axis')
					]),
				_List_Nil),
				A2(
				$elm$svg$Svg$text_,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x('4'),
						$elm$svg$Svg$Attributes$y('24'),
						$elm$svg$Svg$Attributes$class('axistext')
					]),
				_List_fromArray(
					[
						$elm$svg$Svg$text(
						$elm$core$String$fromInt(
							$elm$core$Basics$round(top)))
					])),
				A2(
				$elm$svg$Svg$polyline,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points(
						points(
							function ($) {
								return $.dI;
							})),
						$elm$svg$Svg$Attributes$class('line scope')
					]),
				_List_Nil),
				A2(
				$elm$svg$Svg$polyline,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$points(
						points(
							function ($) {
								return $.dH;
							})),
						$elm$svg$Svg$Attributes$class('line done')
					]),
				_List_Nil),
				A2(
				$elm$svg$Svg$text_,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$author$project$Charts$f2($author$project$Charts$chartW - 120)),
						$elm$svg$Svg$Attributes$y('14'),
						$elm$svg$Svg$Attributes$class('lscope')
					]),
				_List_fromArray(
					[
						$elm$svg$Svg$text('— scope')
					])),
				A2(
				$elm$svg$Svg$text_,
				_List_fromArray(
					[
						$elm$svg$Svg$Attributes$x(
						$author$project$Charts$f2($author$project$Charts$chartW - 60)),
						$elm$svg$Svg$Attributes$y('14'),
						$elm$svg$Svg$Attributes$class('ldone')
					]),
				_List_fromArray(
					[
						$elm$svg$Svg$text('— done')
					]))
			]));
};
var $author$project$Charts$leadTime = function (f) {
	if ($elm$core$List$isEmpty(f.c1)) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dim')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('No closed beads yet.')
				]));
	} else {
		var top = A2(
			$elm$core$Basics$max,
			1,
			A2(
				$elm$core$Maybe$withDefault,
				1,
				$elm$core$List$maximum(f.c1)));
		var y = function (d) {
			return ($author$project$Charts$chartH - 20) - ((d / top) * ($author$project$Charts$chartH - 40));
		};
		var sorted = $elm$core$List$sort(f.c1);
		var rule = F3(
			function (label, d, cls) {
				return _List_fromArray(
					[
						A2(
						$elm$svg$Svg$line,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x1('30'),
								$elm$svg$Svg$Attributes$y1(
								$author$project$Charts$f2(
									y(d))),
								$elm$svg$Svg$Attributes$x2(
								$author$project$Charts$f2($author$project$Charts$chartW - 20)),
								$elm$svg$Svg$Attributes$y2(
								$author$project$Charts$f2(
									y(d))),
								$elm$svg$Svg$Attributes$class('rule ' + cls)
							]),
						_List_Nil),
						A2(
						$elm$svg$Svg$text_,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$x(
								$author$project$Charts$f2($author$project$Charts$chartW - 90)),
								$elm$svg$Svg$Attributes$y(
								$author$project$Charts$f2(
									y(d) - 3)),
								$elm$svg$Svg$Attributes$class('axistext')
							]),
						_List_fromArray(
							[
								$elm$svg$Svg$text(
								label + (' ' + ($elm$core$String$fromInt(d) + 'd')))
							]))
					]);
			});
		var n = $elm$core$List$length(f.c1);
		var x = function (i) {
			return 30 + ((i * ($author$project$Charts$chartW - 50)) / A2($elm$core$Basics$max, 1, n - 1));
		};
		return A2(
			$elm$svg$Svg$svg,
			_List_fromArray(
				[
					$elm$svg$Svg$Attributes$width(
					$elm$core$String$fromFloat($author$project$Charts$chartW)),
					$elm$svg$Svg$Attributes$height(
					$elm$core$String$fromFloat($author$project$Charts$chartH)),
					$elm$svg$Svg$Attributes$class('svgchart')
				]),
			_Utils_ap(
				A2(
					$elm$core$List$indexedMap,
					F2(
						function (i, d) {
							return A2(
								$elm$svg$Svg$circle,
								_List_fromArray(
									[
										$elm$svg$Svg$Attributes$cx(
										$author$project$Charts$f2(
											x(i))),
										$elm$svg$Svg$Attributes$cy(
										$author$project$Charts$f2(
											y(d))),
										$elm$svg$Svg$Attributes$r('3.5'),
										$elm$svg$Svg$Attributes$class('dot')
									]),
								_List_Nil);
						}),
					sorted),
				_Utils_ap(
					A3(rule, 'p50', f.db, 'p50'),
					_Utils_ap(
						A3(rule, 'p85', f.dc, 'p85'),
						A3(rule, 'p95', f.dd, 'p95')))));
	}
};
var $author$project$Charts$throughput = function (f) {
	var top = A2(
		$elm$core$Basics$max,
		1,
		A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.cH;
					},
					f.dM))));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('bars')
			]),
		A2(
			$elm$core$List$map,
			function (w) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('barcol')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barnum')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(w.cH))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barfill'),
									A2(
									$elm$html$Html$Attributes$style,
									'height',
									$elm$core$String$fromInt(((100 * w.cH) / top) | 0) + '%')
								]),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barlabel')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$Calendar$monthName(
										$author$project$Calendar$civil(w.dx).bN) + (' ' + $elm$core$String$fromInt(
										$author$project$Calendar$civil(w.dx).bf)))
								]))
						]));
			},
			f.dM));
};
var $author$project$Charts$viewFlow = function (f) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('flow')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('chart')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('ctitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Burnup: scope and done')
							])),
						$author$project$Charts$burnup(f)
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('chart')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('ctitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Throughput: beads closed per week')
							])),
						$author$project$Charts$throughput(f)
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('chart')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('ctitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Lead time: days from created to closed')
							])),
						$author$project$Charts$leadTime(f)
					]))
			]));
};
var $author$project$Main$ClearTarget = {$: 44};
var $author$project$Main$nodeH = 44;
var $author$project$Main$nodeW = 210;
var $author$project$Main$viewGraph = F4(
	function (sel, aimAt, beads, g) {
		var y = function (n) {
			return 48 + (n.cj * ($author$project$Main$nodeH + 16));
		};
		var x = function (n) {
			return 24 + (n.b7 * ($author$project$Main$nodeW + 50));
		};
		var u = {
			cK: $elm$core$Set$fromList(g.cK),
			b5: $elm$core$Dict$fromList(
				A2(
					$elm$core$List$map,
					function (t) {
						return _Utils_Tuple2(t.bo, t.bK);
					},
					g.b5)),
			aj: A2($author$project$Layout$nodes, beads, g),
			c8: g.c8
		};
		var width = 24 + ((1 + A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.b7;
					},
					u.aj)))) * ($author$project$Main$nodeW + 50));
		var on = F2(
			function (cond, name) {
				return cond ? (' ' + name) : '';
			});
		var height = 72 + ((1 + A2(
			$elm$core$Maybe$withDefault,
			0,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.cj;
					},
					u.aj)))) * ($author$project$Main$nodeH + 16));
		var head = F2(
			function (l, label) {
				return A2(
					$elm$svg$Svg$text_,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$x(
							$elm$core$String$fromInt(24 + (l * ($author$project$Main$nodeW + 50)))),
							$elm$svg$Svg$Attributes$y('30'),
							$elm$svg$Svg$Attributes$class('ghead')
						]),
					_List_fromArray(
						[
							$elm$svg$Svg$text(label)
						]));
			});
		var gate = function (id) {
			return A2(
				$elm$core$Maybe$withDefault,
				0,
				A2($elm$core$Dict$get, id, u.b5));
		};
		var gating = $elm$core$List$length(
			A2(
				$elm$core$List$filter,
				function (n) {
					return (!n.b7) && (gate(n.bY.bo) > 0);
				},
				u.aj));
		var crit = function (id) {
			return A2($elm$core$Set$member, id, u.cK);
		};
		var node = function (n) {
			return A2(
				$elm$svg$Svg$g,
				_List_fromArray(
					[
						$elm$svg$Svg$Events$onClick(
						$author$project$Main$Select(n.bY.bo)),
						$elm$svg$Svg$Attributes$class('gn')
					]),
				_Utils_ap(
					_List_fromArray(
						[
							A2(
							$elm$svg$Svg$rect,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$x(
									$elm$core$String$fromInt(
										x(n))),
									$elm$svg$Svg$Attributes$y(
									$elm$core$String$fromInt(
										y(n))),
									$elm$svg$Svg$Attributes$width(
									$elm$core$String$fromInt($author$project$Main$nodeW)),
									$elm$svg$Svg$Attributes$height(
									$elm$core$String$fromInt($author$project$Main$nodeH)),
									$elm$svg$Svg$Attributes$class(
									'gnode' + (A2(
										on,
										_Utils_eq(
											sel,
											$elm$core$Maybe$Just(n.bY.bo)),
										'current') + (A2(
										on,
										crit(n.bY.bo),
										'crit') + A2(
										on,
										gate(n.bY.bo) > 0,
										'gate'))))
								]),
							_List_Nil),
							A2(
							$elm$svg$Svg$text_,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$x(
									$elm$core$String$fromInt(
										x(n) + 8)),
									$elm$svg$Svg$Attributes$y(
									$elm$core$String$fromInt(
										y(n) + 17)),
									$elm$svg$Svg$Attributes$class('gid')
								]),
							_List_fromArray(
								[
									$elm$svg$Svg$text(
									n.bY.bo + ('  ' + $author$project$Types$statusLabel(n.bY.cn)))
								])),
							A2(
							$elm$svg$Svg$text_,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$x(
									$elm$core$String$fromInt(
										x(n) + 8)),
									$elm$svg$Svg$Attributes$y(
									$elm$core$String$fromInt(
										y(n) + 33)),
									$elm$svg$Svg$Attributes$class('gtitle')
								]),
							_List_fromArray(
								[
									$elm$svg$Svg$text(
									A2($elm$core$String$left, 26, n.bY.W))
								]))
						]),
					(gate(n.bY.bo) > 0) ? _List_fromArray(
						[
							A2(
							$elm$svg$Svg$text_,
							_List_fromArray(
								[
									$elm$svg$Svg$Attributes$x(
									$elm$core$String$fromInt(
										(x(n) + $author$project$Main$nodeW) - 8)),
									$elm$svg$Svg$Attributes$y(
									$elm$core$String$fromInt(
										y(n) + 17)),
									$elm$svg$Svg$Attributes$class('ggate'),
									$elm$svg$Svg$Attributes$textAnchor('end')
								]),
							_List_fromArray(
								[
									$elm$svg$Svg$text(
									'frees ' + $elm$core$String$fromInt(
										gate(n.bY.bo)))
								]))
						]) : _List_Nil));
		};
		var at = function (id) {
			return $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (n) {
						return _Utils_eq(n.bY.bo, id);
					},
					u.aj));
		};
		var link = function (_v5) {
			var from_ = _v5.a;
			var to_ = _v5.b;
			var _v2 = _Utils_Tuple2(
				at(to_),
				at(from_));
			if ((!_v2.a.$) && (!_v2.b.$)) {
				var target_ = _v2.a.a;
				var from = _v2.b.a;
				var _v3 = _Utils_Tuple2(
					x(from),
					y(from) + (($author$project$Main$nodeH / 2) | 0));
				var x2 = _v3.a;
				var y2 = _v3.b;
				var _v4 = _Utils_Tuple2(
					x(target_) + $author$project$Main$nodeW,
					y(target_) + (($author$project$Main$nodeH / 2) | 0));
				var x1 = _v4.a;
				var y1 = _v4.b;
				var mid = $elm$core$String$fromInt(((x1 + x2) / 2) | 0);
				return _List_fromArray(
					[
						A2(
						$elm$svg$Svg$path,
						_List_fromArray(
							[
								$elm$svg$Svg$Attributes$d(
								'M' + ($elm$core$String$fromInt(x1) + (',' + ($elm$core$String$fromInt(y1) + (' C' + (mid + (',' + ($elm$core$String$fromInt(y1) + (' ' + (mid + (',' + ($elm$core$String$fromInt(y2) + (' ' + ($elm$core$String$fromInt(x2) + (',' + $elm$core$String$fromInt(y2)))))))))))))))),
								$elm$svg$Svg$Attributes$class(
								'edge' + A2(
									on,
									crit(to_) && crit(from_),
									'crit'))
							]),
						_List_Nil)
					]);
			} else {
				return _List_Nil;
			}
		};
		var aim = function () {
			if (!aimAt.$) {
				var t = aimAt.a;
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('gtarget'),
								$elm$html$Html$Events$onClick($author$project$Main$ClearTarget)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'to ' + (t + (' ' + (A2(
									$elm$core$Maybe$withDefault,
									'',
									A2(
										$elm$core$Maybe$map,
										A2(
											$elm$core$Basics$composeR,
											function ($) {
												return $.W;
											},
											$elm$core$String$left(40)),
										$elm$core$List$head(
											A2(
												$elm$core$List$filter,
												function (b) {
													return _Utils_eq(b.bo, t);
												},
												beads)))) + ' ✕'))))
							]))
					]);
			} else {
				return _List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('T on a bead: critical path to it')
							]))
					]);
			}
		}();
		return $elm$core$List$isEmpty(u.aj) ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty')
				]),
			_Utils_ap(
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dtitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Nothing waits')
							])),
						A2(
						$elm$html$Html$div,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text(
								function () {
									if (!aimAt.$) {
										var t = aimAt.a;
										return t + ' needs no open bead, so it can start now.';
									} else {
										return 'No open bead needs another open bead, so all ' + ($elm$core$String$fromInt(u.c8) + ' open beads can start in any order.');
									}
								}())
							]))
					]),
				aim)) : A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('gsum')
						]),
					A2(
						$elm$core$List$cons,
						$elm$html$Html$text(
							$elm$core$String$fromInt(
								$elm$core$List$length(u.aj)) + (' of ' + ($elm$core$String$fromInt(u.c8) + (' open beads wait or hold others up · ' + ($elm$core$String$fromInt(gating) + (' need nothing open and free others · critical path ' + ($elm$core$String$fromInt(
								$elm$core$Set$size(u.cK)) + ' steps  '))))))),
						aim)),
					A2(
					$elm$svg$Svg$svg,
					_List_fromArray(
						[
							$elm$svg$Svg$Attributes$width(
							$elm$core$String$fromInt(width)),
							$elm$svg$Svg$Attributes$height(
							$elm$core$String$fromInt(height)),
							$elm$svg$Svg$Attributes$class('graph')
						]),
					A2(
						$elm$core$List$cons,
						A2(head, 0, 'needs nothing open'),
						_Utils_ap(
							A2(
								$elm$core$List$map,
								function (l) {
									return A2(
										head,
										l,
										'after ' + ($elm$core$String$fromInt(l) + ((l === 1) ? ' step' : ' steps')));
								},
								A2(
									$elm$core$List$range,
									1,
									A2(
										$elm$core$Maybe$withDefault,
										0,
										$elm$core$List$maximum(
											A2(
												$elm$core$List$map,
												function ($) {
													return $.b7;
												},
												u.aj))))),
							_Utils_ap(
								A2($elm$core$List$concatMap, link, g.c3),
								A2($elm$core$List$map, node, u.aj)))))
				]));
	});
var $author$project$Main$selMark = F2(
	function (sel, id) {
		return _Utils_eq(
			sel,
			$elm$core$Maybe$Just(id)) ? _List_fromArray(
			[
				$elm$html$Html$Attributes$id('sel')
			]) : _List_Nil;
	});
var $author$project$Main$listRow = F2(
	function (sel, b) {
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				A2($author$project$Main$selMark, sel, b.bo),
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('lrow', true),
								_Utils_Tuple2(
								'current',
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(b.bo)))
							])),
						$elm$html$Html$Events$onClick(
						$author$project$Main$Select(b.bo))
					])),
			_List_fromArray(
				[
					$author$project$Widgets$prioBadge(b),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('id')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.bo)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class(
							'status st-' + $author$project$Widgets$statusClass(b.cn))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Types$statusLabel(b.cn))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ltitle')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.W),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('kind')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('  ' + b.eB)
								]))
						])),
					$author$project$Widgets$chips(b),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$isEmpty(b.a_) ? '—' : ('@' + b.a_))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$isEmpty(b.bh) ? '—' : $author$project$Widgets$dueText(b))
						]))
				]));
	});
var $author$project$Main$viewList = F2(
	function (sel, beads) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('list')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('lrow lhead')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('ID')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('STATUS')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('TITLE')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('LABELS')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('OWNER')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('DUE')
								]))
						])),
				A2(
					$elm$core$List$map,
					$author$project$Main$listRow(sel),
					$author$project$Board$ordered(beads))));
	});
var $author$project$Charts$mini = F3(
	function (select, sel, b) {
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				A2($author$project$Charts$selAttr, sel, b.bo),
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('mini', true),
								_Utils_Tuple2(
								'current',
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(b.bo)))
							])),
						$elm$html$Html$Events$onClick(
						select(b.bo)),
						$elm$html$Html$Attributes$title(b.W)
					])),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('id')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(b.bo)
						])),
					$elm$html$Html$text(
					' ' + A2($elm$core$String$left, 22, b.W))
				]));
	});
var $author$project$Charts$quick = F2(
	function (p, c) {
		return ((p <= 2) && ((c === 1) || (c === 2))) ? ' quickwin' : '';
	});
var $author$project$Charts$viewMatrix = F3(
	function (select, sel, rows) {
		var heads = A2(
			$elm$core$Maybe$withDefault,
			_List_Nil,
			A2(
				$elm$core$Maybe$map,
				A2(
					$elm$core$Basics$composeR,
					$elm$core$Tuple$second,
					$elm$core$List$map(
						function ($) {
							return $.W;
						})),
				$elm$core$List$head(rows)));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('matrix')
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('mrow mhead')
						]),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('mcell mlabel')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('impact \u005C effort')
								])),
						A2(
							$elm$core$List$map,
							function (h) {
								return A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('mcell')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(h)
										]));
							},
							heads))),
				A2(
					$elm$core$List$indexedMap,
					F2(
						function (p, _v0) {
							var label = _v0.a;
							var cells = _v0.b;
							return A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('mrow')
									]),
								A2(
									$elm$core$List$cons,
									A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('mcell mlabel')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text(label)
											])),
									A2(
										$elm$core$List$indexedMap,
										F2(
											function (c, cell) {
												return A2(
													$elm$html$Html$div,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class(
															'mcell' + A2($author$project$Charts$quick, p, c))
														]),
													A2(
														$elm$core$List$map,
														A2($author$project$Charts$mini, select, sel),
														cell.bD));
											}),
										cells)));
						}),
					rows)));
	});
var $author$project$Charts$ageText = function (h) {
	return (h < 1) ? 'just now' : ((h < 48) ? ($elm$core$String$fromInt(
		$elm$core$Basics$round(h)) + ' h') : ($elm$core$String$fromInt(
		$elm$core$Basics$round(h / 24)) + ' days'));
};
var $author$project$Charts$agingList = function (m) {
	return $elm$core$List$isEmpty(m.cu) ? A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dim')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('Nothing is in progress.')
			])) : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('aging')
			]),
		A2(
			$elm$core$List$map,
			function (a) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('agerow')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(a.bo)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('ltitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(a.W)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class(
									(a.cZ > 48) ? 'late' : 'dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$Charts$ageText(a.cZ))
								]))
						]));
			},
			m.cu));
};
var $author$project$Charts$capacityList = function (m) {
	return $elm$core$List$isEmpty(m.bW) ? A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dim')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('No agent has reported its capacity yet.')
			])) : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('outcomes')
			]),
		A2(
			$elm$core$List$map,
			function (a) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('outrow')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('outname')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(a.dQ)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('outtrack')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('outfill out-success'),
											A2(
											$elm$html$Html$Attributes$style,
											'width',
											$elm$core$String$fromInt(
												A2(
													$elm$core$Basics$min,
													100,
													((a.bF * 100) / A2(
														$elm$core$Basics$max,
														1,
														A2(
															$elm$core$Maybe$withDefault,
															1,
															$elm$core$List$maximum(
																A2(
																	$elm$core$List$map,
																	function ($) {
																		return $.bF;
																	},
																	m.bW))))) | 0)) + '%')
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(a.bF) + ' at once')
								]))
						]));
			},
			m.bW));
};
var $elm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $author$project$Charts$pctText = function (v) {
	if (!v.$) {
		var x = v.a;
		return $elm$core$String$fromInt(
			$elm$core$Basics$round(x)) + '%';
	} else {
		return '—';
	}
};
var $author$project$Charts$kpis = function (m) {
	var good = F3(
		function (v, hi, lo) {
			if (v.$ === 1) {
				return 'none';
			} else {
				var x = v.a;
				return (_Utils_cmp(x, hi) > -1) ? 'good' : ((_Utils_cmp(x, lo) > -1) ? 'warn' : 'bad');
			}
		});
	var bias = function () {
		var _v1 = m.eh;
		if (!_v1.$) {
			var b = _v1.a;
			return (b > 0) ? ('took ' + ($elm$core$String$fromInt(
				$elm$core$Basics$round(b)) + '% longer than estimated')) : ('took ' + ($elm$core$String$fromInt(
				$elm$core$Basics$round(
					$elm$core$Basics$abs(b))) + '% less than estimated'));
		} else {
			return 'no estimate to compare with yet';
		}
	}();
	return _List_fromArray(
		[
			A4(
			$author$project$Charts$kpi,
			'none',
			'velocity',
			A2($author$project$Charts$one, m.dT, ' pts/wk'),
			'average points closed per week over the last 4 weeks'),
			A4(
			$author$project$Charts$kpi,
			'none',
			'forecast',
			A2($author$project$Charts$one, m.er, ' wk'),
			$elm$core$String$fromInt(m.e0) + ' points left at that pace'),
			A4(
			$author$project$Charts$kpi,
			A3(good, m.dD, 80, 60),
			'success rate',
			$author$project$Charts$pctText(m.dD),
			$elm$core$String$fromInt(m.dl) + ' reports'),
			A4(
			$author$project$Charts$kpi,
			function () {
				var _v0 = m.dp;
				if (_v0.$ === 1) {
					return 'none';
				} else {
					var r = _v0.a;
					return (r <= 20) ? 'good' : ((r <= 40) ? 'warn' : 'bad');
				}
			}(),
			'rework',
			$author$project$Charts$pctText(m.dp),
			'reports that needed more than one attempt'),
			A4(
			$author$project$Charts$kpi,
			'none',
			'estimate error',
			$author$project$Charts$pctText(m.ei),
			$elm$core$String$fromInt(m.ej) + (' beads · ' + bias)),
			A4(
			$author$project$Charts$kpi,
			'none',
			'utilization',
			$author$project$Charts$pctText(m.fu),
			$elm$core$String$fromInt(m.fy) + (' in progress, capacity ' + $elm$core$String$fromInt(m.bF))),
			A4(
			$author$project$Charts$kpi,
			'none',
			'minutes / point',
			A2($author$project$Charts$one, m.eK, ''),
			'actual work minutes per point of weight'),
			A4(
			$author$project$Charts$kpi,
			'none',
			'tokens / point',
			$author$project$Charts$thousands(m.fp),
			$elm$core$String$fromInt(
				$elm$core$Basics$round(
					A2($elm$core$Maybe$withDefault, 0, m.d3))) + ' cents per point'),
			A4(
			$author$project$Charts$kpi,
			'none',
			'flow efficiency',
			$author$project$Charts$pctText(m.eq),
			'work time as a share of the time from created to closed'),
			A4(
			$author$project$Charts$kpi,
			'none',
			'lead time',
			$elm$core$String$fromInt(
				$elm$core$Basics$round(m.eC)) + ' h',
			'median hours from created to closed'),
			A4(
			$author$project$Charts$kpi,
			A2(
				$elm$core$Basics$always,
				_Utils_eq(m.cr, $elm$core$Maybe$Nothing) ? 'none' : 'good',
				A3(
					good,
					$elm$core$Maybe$Just(
						100 - A2($elm$core$Maybe$withDefault, 100, m.cr)),
					0,
					0)),
			'tests passing',
			$author$project$Charts$pctText(m.cr),
			'of the tests agents reported'),
			A4(
			$author$project$Charts$kpi,
			(m.cy > 0) ? 'warn' : 'none',
			'blocked',
			$elm$core$String$fromInt(m.cy),
			$elm$core$String$fromInt(m.eG) + ' reports under 60% confidence')
		]);
};
var $author$project$Charts$levelBars = function (ls) {
	if ($elm$core$List$isEmpty(ls)) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dim')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Nothing reported yet.')
				]));
	} else {
		var top = A2(
			$elm$core$Basics$max,
			1,
			A2(
				$elm$core$Maybe$withDefault,
				1,
				$elm$core$List$maximum(
					A2(
						$elm$core$List$map,
						function ($) {
							return $.bD;
						},
						ls))));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('outcomes')
				]),
			A2(
				$elm$core$List$map,
				function (l) {
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('outrow')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('outname')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(l.eF))
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('outtrack')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('outfill out-success'),
												A2(
												$elm$html$Html$Attributes$style,
												'width',
												$elm$core$String$fromInt(((100 * l.cp) / top) | 0) + '%')
											]),
										_List_Nil),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('outfill out-partial'),
												A2(
												$elm$html$Html$Attributes$style,
												'width',
												$elm$core$String$fromInt(((100 * (l.bD - l.cp)) / top) | 0) + '%')
											]),
										_List_Nil)
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('dim')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$elm$core$String$fromInt(l.cp) + ('/' + ($elm$core$String$fromInt(l.bD) + ' ok')))
									]))
							]));
				},
				ls));
	}
};
var $author$project$Charts$outcomeBars = function (m) {
	var total = A2(
		$elm$core$Basics$max,
		1,
		$elm$core$List$sum(
			A2($elm$core$List$map, $elm$core$Tuple$second, m.c9)));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('outcomes')
			]),
		A2(
			$elm$core$List$map,
			function (_v0) {
				var name = _v0.a;
				var n = _v0.b;
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('outrow')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('outname out-' + name)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(name)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('outtrack')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('outfill out-' + name),
											A2(
											$elm$html$Html$Attributes$style,
											'width',
											$elm$core$String$fromInt(((100 * n) / total) | 0) + '%')
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(n))
								]))
						]));
			},
			A2($elm$core$List$sortBy, $elm$core$Tuple$first, m.c9)));
};
var $author$project$Charts$velocityBars = function (m) {
	var top = A2(
		$elm$core$Basics$max,
		1,
		A2(
			$elm$core$Maybe$withDefault,
			1,
			$elm$core$List$maximum(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.cf;
					},
					m.dK))));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('bars small')
			]),
		A2(
			$elm$core$List$map,
			function (w) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('barcol')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barnum')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(w.cf))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barfill'),
									A2(
									$elm$html$Html$Attributes$style,
									'height',
									$elm$core$String$fromInt(((100 * w.cf) / top) | 0) + '%')
								]),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('barlabel')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									A2($elm$core$String$dropLeft, 5, w.dx))
								]))
						]));
			},
			m.dK));
};
var $author$project$Charts$viewMetrics = function (mm) {
	if (mm.$ === 1) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('loading metrics…')
				]));
	} else {
		var m = mm.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('metrics')
				]),
			((!m.dl) && (!m.fw)) ? _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('empty')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dtitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Nothing measured yet')
								])),
							A2(
							$elm$html$Html$div,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Agents report what they measure with gebed_report: outcome, weight, complexity, minutes, attempts, tokens, tests and capacity.')
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('The gebed-pm skill tells them how. Install it with: gebed skill install')
								]))
						]))
				]) : _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('kpis')
						]),
					$author$project$Charts$kpis(m)),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('mgrid')
						]),
					_List_fromArray(
						[
							A2(
							$author$project$Charts$panel,
							'Velocity: points closed per week',
							$author$project$Charts$velocityBars(m)),
							A2(
							$author$project$Charts$panel,
							'Outcomes of reports',
							$author$project$Charts$outcomeBars(m)),
							A2(
							$author$project$Charts$panel,
							'Capacity: agents and what they can run at once',
							$author$project$Charts$capacityList(m)),
							A2(
							$author$project$Charts$panel,
							'Work in progress that has not moved',
							$author$project$Charts$agingList(m)),
							A2(
							$author$project$Charts$panel,
							'Complexity: how often work succeeds',
							$author$project$Charts$levelBars(m.d2)),
							A2(
							$author$project$Charts$panel,
							'Weight: beads per size',
							$author$project$Charts$levelBars(m.fx))
						]))
				]));
	}
};
var $author$project$Main$DragStart = F2(
	function (a, b) {
		return {$: 32, a: a, b: b};
	});
var $author$project$Main$ZoomBy = function (a) {
	return {$: 27, a: a};
};
var $author$project$Calendar$dayOfMonth = function (days) {
	return $author$project$Calendar$civil(days).bf;
};
var $author$project$Timeline$cellLabel = F2(
	function (cell, start) {
		return (cell >= 1440) ? $elm$core$String$fromInt(
			$author$project$Calendar$dayOfMonth((start / 1440) | 0)) : ((cell >= 60) ? $author$project$Timeline$pad2(
			(A2($elm$core$Basics$modBy, 1440, start) / 60) | 0) : $author$project$Timeline$clock(start));
	});
var $author$project$Timeline$stamp = function (m) {
	return $author$project$Calendar$toIso((m / 1440) | 0) + (' ' + $author$project$Timeline$clock(m));
};
var $author$project$Timeline$topLabel = F3(
	function (cell, start, isFirst) {
		var day = (start / 1440) | 0;
		var c = $author$project$Calendar$civil(day);
		return (cell >= 1440) ? ((isFirst || (c.bf === 1)) ? ($author$project$Calendar$monthName(c.bN) + (' ' + $elm$core$String$fromInt(c.bV))) : '') : ((isFirst || (!A2($elm$core$Basics$modBy, 1440, start))) ? ($author$project$Calendar$monthName(c.bN) + (' ' + $elm$core$String$fromInt(c.bf))) : '');
	});
var $author$project$Calendar$weekend = function (days) {
	return A2(
		$elm$core$List$member,
		A2($elm$core$Basics$modBy, 7, days + 4),
		_List_fromArray(
			[0, 6]));
};
var $author$project$Main$Wheel = function (a) {
	return {$: 46, a: a};
};
var $author$project$Main$wheelZoom = A2(
	$elm$json$Json$Decode$andThen,
	function (ctrl) {
		return ctrl ? A2(
			$elm$json$Json$Decode$map,
			function (dy) {
				return _Utils_Tuple2(
					$author$project$Main$Wheel(dy),
					true);
			},
			A2($elm$json$Json$Decode$field, 'deltaY', $elm$json$Json$Decode$float)) : $elm$json$Json$Decode$fail('scroll');
	},
	A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool));
var $author$project$Main$viewWaterfall = F3(
	function (model, sel, beads) {
		var zoom = $author$project$Timeline$zoomAt(model.aD);
		var cell = zoom.cE;
		var cellNode = F2(
			function (i, start) {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('wd', true),
									_Utils_Tuple2(
									'wend',
									(cell >= 1440) && $author$project$Calendar$weekend((start / 1440) | 0)),
									_Utils_Tuple2(
									'wnow',
									(_Utils_cmp(start, model.K) < 1) && (_Utils_cmp(model.K, start + cell) < 0)),
									_Utils_Tuple2(
									'wmid',
									(cell < 1440) && (!A2($elm$core$Basics$modBy, 1440, start)))
								]))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($author$project$Timeline$cellLabel, cell, start))
						]));
			});
		var monthNode = F2(
			function (i, start) {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('wm')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A3($author$project$Timeline$topLabel, cell, start, !i))
						]));
			});
		var shift = function (s) {
			var _v1 = model.I;
			if (!_v1.$) {
				var d = _v1.a;
				return _Utils_eq(d.bo, s.bY.bo) ? ($elm$core$Basics$round(d.bi / $author$project$Main$cellW) * cell) : 0;
			} else {
				return 0;
			}
		};
		var c = $author$project$Main$clockOf(model);
		var ss = A2($author$project$Timeline$spans, c, beads);
		var _v0 = A4(
			$author$project$Timeline$window,
			cell,
			A2($elm$core$Maybe$withDefault, model.K, model.bk),
			c,
			ss);
		var from = _v0.a;
		var to = _v0.b;
		var px = function (m) {
			return (((m - from) * $author$project$Main$cellW) / cell) | 0;
		};
		var bar = function (s) {
			var width = s.bR ? A2($elm$core$Basics$max, 8, ((((s.X - s.dx) * $author$project$Main$cellW) / cell) | 0) - 2) : ($author$project$Main$cellW - 2);
			var moved = shift(s);
			var late = s.bR && ((_Utils_cmp(s.X, model.K) < 0) && (!_Utils_eq(s.bY.cn, $author$project$Types$Closed)));
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('wbar', true),
								_Utils_Tuple2(
								'wbar-' + $author$project$Widgets$statusClass(s.bY.cn),
								true),
								_Utils_Tuple2('unsched', !s.bR),
								_Utils_Tuple2('late', late),
								_Utils_Tuple2(
								'current',
								_Utils_eq(
									sel,
									$elm$core$Maybe$Just(s.bY.bo))),
								_Utils_Tuple2('dragging', !(!moved))
							])),
						A2(
						$elm$html$Html$Attributes$style,
						'left',
						$elm$core$String$fromInt(
							px(s.dx + moved)) + 'px'),
						A2(
						$elm$html$Html$Attributes$style,
						'width',
						$elm$core$String$fromInt(width) + 'px'),
						$elm$html$Html$Attributes$title(
						s.bR ? ($author$project$Timeline$stamp(s.dx + moved) + (' → ' + $author$project$Timeline$stamp(s.X + moved))) : 'not scheduled yet: move it with H and L, or drag it'),
						A2(
						$elm$html$Html$Events$preventDefaultOn,
						'mousedown',
						A2(
							$elm$json$Json$Decode$map,
							function (x) {
								return _Utils_Tuple2(
									A2($author$project$Main$DragStart, s.bY.bo, x),
									true);
							},
							A2($elm$json$Json$Decode$field, 'pageX', $elm$json$Json$Decode$float)))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(s.bY.W)
					]));
		};
		var inWindow = function (s) {
			return (_Utils_cmp(s.X + cell, from) > -1) && (_Utils_cmp(s.dx, to + cell) < 1);
		};
		var n = (((to - from) / cell) | 0) + 1;
		var starts = A2(
			$elm$core$List$map,
			function (i) {
				return from + (i * cell);
			},
			A2($elm$core$List$range, 0, n - 1));
		var total = n * $author$project$Main$cellW;
		var runBar = function (r) {
			var mins = A2($elm$core$Basics$max, 1, (r.eM / 60000) | 0);
			var at = ((r.dy / 60000) | 0) + model.aa;
			return ((r.dy > 0) && ((_Utils_cmp(at + mins, from) > -1) && (_Utils_cmp(at, to + cell) < 1))) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('wrun'),
						A2(
						$elm$html$Html$Attributes$style,
						'left',
						$elm$core$String$fromInt(
							px(at)) + 'px'),
						A2(
						$elm$html$Html$Attributes$style,
						'width',
						$elm$core$String$fromInt(
							A2($elm$core$Basics$max, 3, ((mins * $author$project$Main$cellW) / cell) | 0)) + 'px'),
						$elm$html$Html$Attributes$title(
						'agent run: ' + (r.c2 + (' · ' + ($author$project$Timeline$stamp(at) + (' · ' + ($elm$core$String$fromInt(mins) + ' min'))))))
					]),
				_List_Nil) : $elm$html$Html$text('');
		};
		var row = function (s) {
			return A2(
				$elm$html$Html$div,
				_Utils_ap(
					A2($author$project$Main$selMark, sel, s.bY.bo),
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('wrow', true),
									_Utils_Tuple2(
									'current',
									_Utils_eq(
										sel,
										$elm$core$Maybe$Just(s.bY.bo)))
								]))
						])),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('wlabel'),
								$elm$html$Html$Events$onClick(
								$author$project$Main$Select(s.bY.bo))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('id')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(s.bY.bo)
									])),
								$elm$html$Html$text(' ' + s.bY.W)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('wtrack'),
								A2(
								$elm$html$Html$Attributes$style,
								'width',
								$elm$core$String$fromInt(total) + 'px')
							]),
						_List_fromArray(
							[
								((_Utils_cmp(model.K, from) > -1) && (_Utils_cmp(model.K, to) < 1)) ? A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('wtoday'),
										A2(
										$elm$html$Html$Attributes$style,
										'left',
										$elm$core$String$fromInt(
											px(model.K)) + 'px')
									]),
								_List_Nil) : $elm$html$Html$text(''),
								inWindow(s) ? bar(s) : $elm$html$Html$text(''),
								A2(
								$elm$html$Html$div,
								_List_Nil,
								A2($elm$core$List$map, runBar, s.bY.fc))
							]))
					]));
		};
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('wf'),
					$elm$html$Html$Attributes$id('wf'),
					A2(
					$elm$html$Html$Attributes$style,
					'--cw',
					$elm$core$String$fromInt($author$project$Main$cellW) + 'px'),
					A2($elm$html$Html$Events$preventDefaultOn, 'wheel', $author$project$Main$wheelZoom)
				]),
			A2(
				$elm$core$List$cons,
				A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('wrow wruler')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('wlabel')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('zoomctl')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('zbtn'),
													$elm$html$Html$Events$onClick(
													$author$project$Main$ZoomBy(-1))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('−')
												])),
											$elm$html$Html$text(' zoom: ' + (zoom.A + ' ')),
											A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('zbtn'),
													$elm$html$Html$Events$onClick(
													$author$project$Main$ZoomBy(1))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('+')
												]))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('wtrack'),
									A2(
									$elm$html$Html$Attributes$style,
									'width',
									$elm$core$String$fromInt(total) + 'px')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('wmonths')
										]),
									A2($elm$core$List$indexedMap, monthNode, starts)),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('wdays')
										]),
									A2($elm$core$List$indexedMap, cellNode, starts))
								]))
						])),
				A2($elm$core$List$map, row, ss)));
	});
var $author$project$Main$viewBodyWith = F2(
	function (model, beads) {
		var sel = A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.bo;
			},
			$author$project$Main$selected(model));
		var _v0 = model.b;
		switch (_v0) {
			case 0:
				return _List_fromArray(
					[
						A2($author$project$Main$viewList, sel, beads)
					]);
			case 2:
				return _List_fromArray(
					[
						A4($author$project$Main$viewGraph, sel, model.f, beads, model.aq)
					]);
			case 12:
				return _List_fromArray(
					[
						A6(
						$author$project$Rings$view,
						{d$: $author$project$Main$ClearFilter, bn: $author$project$Main$Hover, eu: model.bn, e_: model.aO, fa: model.aP, fn: $author$project$Main$TogglePhase, fo: $author$project$Main$ToggleRing},
						$author$project$Main$Select,
						sel,
						model.bv,
						beads,
						model.bG)
					]);
			case 3:
				return _List_fromArray(
					[
						A3($author$project$Main$viewWaterfall, model, sel, beads)
					]);
			case 10:
				return _List_fromArray(
					[
						$author$project$Charts$viewMetrics(model.bs),
						$author$project$Tokens$routing(model.dG)
					]);
			case 13:
				return A2(
					$author$project$Main$loaded,
					model.bc,
					function (ms) {
						return _List_fromArray(
							[
								A2(
								$author$project$Chat$view,
								$author$project$Main$GotoBead(
									A2($elm$core$Maybe$withDefault, '', model.c)),
								ms)
							]);
					});
			case 11:
				return _List_fromArray(
					[
						A4(
						$author$project$Tokens$view,
						function (i) {
							return A2(
								$elm$core$Maybe$withDefault,
								i,
								A2(
									$elm$core$Maybe$map,
									function ($) {
										return $.W;
									},
									$elm$core$List$head(
										A2(
											$elm$core$List$filter,
											function (b) {
												return _Utils_eq(b.bo, i);
											},
											beads))));
						},
						$author$project$Main$Select,
						sel,
						model.dG)
					]);
			case 4:
				return _List_fromArray(
					[
						A3(
						$author$project$Charts$viewEpics,
						$author$project$Main$Select,
						sel,
						$author$project$Agile$epicGroups(beads))
					]);
			case 8:
				return _List_fromArray(
					[
						$author$project$Charts$viewFlow(
						A2($author$project$Agile$flow, model.az, beads))
					]);
			case 9:
				return _List_fromArray(
					[
						A3(
						$author$project$Charts$viewMatrix,
						$author$project$Main$Select,
						sel,
						A2($author$project$Agile$matrixRows, model.D, beads))
					]);
			default:
				var _v1 = A3($author$project$Agile$columnsFor, model.D, model.b, beads);
				if (!_v1.$) {
					var cols = _v1.a;
					return _List_fromArray(
						[
							A3($author$project$Charts$viewBoard, $author$project$Main$Select, sel, cols)
						]);
				} else {
					return _List_Nil;
				}
		}
	});
var $author$project$Main$viewBody = F2(
	function (model, beads) {
		return $elm$core$List$isEmpty(beads) ? _List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('empty')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dtitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('No beads in this repo yet')
							])),
						A2(
						$elm$html$Html$div,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Press n to create the first one.')
							]))
					]))
			]) : A2($author$project$Main$viewBodyWith, model, beads);
	});
var $author$project$Main$viewMain = function (model) {
	var _v0 = model.V;
	if ((_v0.$ === 2) && (!_v0.a.b)) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('empty')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dtitle')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('No repos yet')
							])),
						A2(
						$elm$html$Html$div,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Press SPC p a and type the path of a repo that has a .beads folder.')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Or start gebed with the paths: gebed ~/code/one ~/code/two')
							]))
					]))
			]);
	} else {
		return (model.b === 14) ? A2(
			$author$project$Main$loaded,
			model.bL,
			function (ls) {
				return _List_fromArray(
					[
						A2($author$project$Lanes$view, $author$project$Main$GotoBead, ls)
					]);
			}) : A2(
			$author$project$Main$loaded,
			model.bD,
			$author$project$Main$viewBody(model));
	}
};
var $author$project$Main$viewNotes = function (model) {
	return (!model.ak) ? $elm$html$Html$text('') : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('drawer')
			]),
		A2(
			$elm$core$List$cons,
			A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('findhead')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('findmode')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('NOTIFICATIONS')
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dim')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('click a line to open the bead · Esc closes')
							]))
					])),
			$elm$core$List$isEmpty(model.a4) ? _List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('nothing yet')
						]))
				]) : A2(
				$elm$core$List$map,
				function (e) {
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('note'),
								$elm$html$Html$Events$onClick(
								A2($author$project$Main$GotoBead, e.ch, e.bY))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('chip')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(e.eB)
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('id')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(' ' + (e.ch + (' ' + e.bY)))
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('dim')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										'  ' + (e.cs + ('  ' + $author$project$Notes$shortTime(e.cw))))
									])),
								A2(
								$elm$html$Html$div,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(e.aR)
									]))
							]));
				},
				model.a4)));
};
var $author$project$Main$PaletteInput = function (a) {
	return {$: 60, a: a};
};
var $author$project$Main$PalettePick = function (a) {
	return {$: 63, a: a};
};
var $author$project$Main$PaletteClose = {$: 64};
var $author$project$Main$PaletteEnter = {$: 62};
var $author$project$Main$PaletteMove = function (a) {
	return {$: 61, a: a};
};
var $author$project$Main$paletteKeys = A2(
	$elm$json$Json$Decode$andThen,
	function (_v0) {
		var k = _v0.a;
		var ctrl = _v0.b;
		var _v1 = _Utils_Tuple2(k, ctrl);
		_v1$6:
		while (true) {
			switch (_v1.a) {
				case 'Escape':
					return $elm$json$Json$Decode$succeed($author$project$Main$PaletteClose);
				case 'Enter':
					return $elm$json$Json$Decode$succeed($author$project$Main$PaletteEnter);
				case 'ArrowDown':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$PaletteMove(1));
				case 'ArrowUp':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$PaletteMove(-1));
				case 'n':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$PaletteMove(1));
					} else {
						break _v1$6;
					}
				case 'p':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$PaletteMove(-1));
					} else {
						break _v1$6;
					}
				default:
					break _v1$6;
			}
		}
		return $elm$json$Json$Decode$fail('typing');
	},
	A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool)));
var $author$project$Main$viewPalette = function (model) {
	var _v0 = model.C;
	if (_v0.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var p = _v0.a;
		var row = F2(
			function (i, e) {
				return A2(
					$elm$html$Html$div,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('hit', true),
										_Utils_Tuple2('palrow', true),
										_Utils_Tuple2(
										'current',
										_Utils_eq(i, p.k))
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Main$PalettePick(i))
							]),
						_Utils_eq(i, p.k) ? _List_fromArray(
							[
								$elm$html$Html$Attributes$id('pal-sel')
							]) : _List_Nil),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hittitle')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(e.bq)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitid')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(e.eA)
								]))
						]));
			});
		var hits = A2($author$project$Main$paletteHits, model, p);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('finder')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('finderbox')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('findhead')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('findmode')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('COMMAND')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('views, repos, settings and every key')
										]))
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$id('palette'),
									$elm$html$Html$Attributes$value(p.t),
									$elm$html$Html$Attributes$placeholder('type to filter'),
									$elm$html$Html$Attributes$autocomplete(false),
									$elm$html$Html$Events$onInput($author$project$Main$PaletteInput),
									A2($elm$html$Html$Events$on, 'keydown', $author$project$Main$paletteKeys)
								]),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hits'),
									$elm$html$Html$Attributes$id('pal-hits')
								]),
							$elm$core$List$isEmpty(hits) ? _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim hitnone')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('nothing matches')
										]))
								]) : A2($elm$core$List$indexedMap, row, hits)),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim findfoot')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('↑ ↓ or Ctrl+p Ctrl+n move · Enter run · Esc close')
								]))
						]))
				]));
	}
};
var $author$project$Keys$prefixMark = function (e) {
	if (e.$ === 1) {
		return ' …';
	} else {
		return '';
	}
};
var $author$project$Keys$hints = function (pending) {
	return A2(
		$elm$core$List$map,
		function (b) {
			return _Utils_Tuple2(
				$author$project$Keys$keyName(b.at),
				_Utils_ap(
					b.bq,
					$author$project$Keys$prefixMark(b.aH)));
		},
		A2(
			$elm$core$Maybe$withDefault,
			_List_Nil,
			$author$project$Keys$bindingsAt(pending)));
};
var $author$project$Main$viewPopup = function (model) {
	var rows = model.ar ? $author$project$Keys$hints(_List_Nil) : $author$project$Keys$hints(model.w);
	return ($elm$core$List$isEmpty(model.w) && (!model.ar)) ? $elm$html$Html$text('') : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('whichkey')
			]),
		A2(
			$elm$core$List$map,
			function (_v0) {
				var k = _v0.a;
				var label = _v0.b;
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('wk')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('key')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(k)
								])),
							$elm$html$Html$text(' ' + label)
						]));
			},
			rows));
};
var $elm$html$Html$li = _VirtualDom_node('li');
var $author$project$Main$repoItem = F2(
	function (current, r) {
		return A2(
			$elm$html$Html$li,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'current',
							_Utils_eq(
								current,
								$elm$core$Maybe$Just(r.A)))
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Main$Pick(r.A))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(r.A),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dim')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(' ' + r.dU)
						]))
				]));
	});
var $elm$html$Html$ul = _VirtualDom_node('ul');
var $author$project$Main$viewRepos = F2(
	function (current, repos) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$ul,
				_List_Nil,
				A2(
					$elm$core$List$map,
					$author$project$Main$repoItem(current),
					repos))
			]);
	});
var $author$project$Main$SetTokenLimit = function (a) {
	return {$: 59, a: a};
};
var $author$project$Main$SettingToggle = function (a) {
	return {$: 57, a: a};
};
var $author$project$Main$SettingsClose = {$: 58};
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $author$project$Settings$isOn = F2(
	function (s, row) {
		switch (row.$) {
			case 0:
				return s.O;
			case 1:
				return s.b1;
			case 2:
				var k = row.a;
				return A2($elm$core$List$member, k, s.ea);
			case 3:
				return s.e2;
			default:
				return s.by > 0;
		}
	});
var $author$project$Settings$label = function (row) {
	switch (row.$) {
		case 0:
			return 'toasts in the page';
		case 1:
			return 'desktop notifications';
		case 2:
			var k = row.a;
			return '  desktop alert for ' + k;
		case 3:
			return 'poll the server for events';
		default:
			return 'token limit per day (0 = off)';
	}
};
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $author$project$Main$viewSettings = function (model) {
	var _v0 = model.R;
	if (_v0.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var sel = _v0.a;
		var row = F2(
			function (i, r) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$classList(
							_List_fromArray(
								[
									_Utils_Tuple2('hit', true),
									_Utils_Tuple2('setrow', true),
									_Utils_Tuple2(
									'current',
									_Utils_eq(i, sel))
								])),
							$elm$html$Html$Events$onClick(
							$author$project$Main$SettingToggle(i))
						]),
					A2(
						$elm$core$List$cons,
						A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitid')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									_Utils_eq(r, $author$project$Settings$Limit) ? '' : (A2($author$project$Settings$isOn, model.G, r) ? '[x]' : '[ ]'))
								])),
						A2(
							$elm$core$List$cons,
							A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('hittitle')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										$author$project$Settings$label(r))
									])),
							_Utils_eq(r, $author$project$Settings$Limit) ? _List_fromArray(
								[
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$id('token-limit'),
											$elm$html$Html$Attributes$type_('number'),
											A2($elm$html$Html$Attributes$attribute, 'min', '0'),
											$elm$html$Html$Attributes$value(
											$elm$core$String$fromInt(model.G.by)),
											$elm$html$Html$Events$onInput($author$project$Main$SetTokenLimit),
											A2(
											$elm$html$Html$Events$stopPropagationOn,
											'click',
											$elm$json$Json$Decode$succeed(
												_Utils_Tuple2($author$project$Main$NoOp, true)))
										]),
									_List_Nil)
								]) : _List_Nil)));
			});
		var escape = A2(
			$elm$json$Json$Decode$andThen,
			function (k) {
				return (k === 'Escape') ? $elm$json$Json$Decode$succeed($author$project$Main$SettingsClose) : $elm$json$Json$Decode$fail('typing');
			},
			A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('finder'),
					A2($elm$html$Html$Events$on, 'keydown', escape)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('finderbox')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('findhead')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('findmode')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('SETTINGS')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('saved in this browser')
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hits')
								]),
							A2($elm$core$List$indexedMap, row, $author$project$Settings$rows)),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim findfoot')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('j k move · Space switch · Esc close')
								]))
						]))
				]));
	}
};
var $author$project$Main$GoView = function (a) {
	return {$: 22, a: a};
};
var $author$project$Stats$tab = F6(
	function (today, clock, view, beads, gating, boards) {
		var k = $elm$core$String$fromInt;
		switch (view) {
			case 1:
				return k(
					$elm$core$List$length(beads));
			case 0:
				return k(
					A2(
						$author$project$Stats$count,
						function (b) {
							return !_Utils_eq(b.cn, $author$project$Types$Closed);
						},
						beads));
			case 2:
				return k(
					$elm$core$List$length(gating.b5));
			case 12:
				return k(
					A2(
						$author$project$Stats$count,
						function (b) {
							return A2($elm$core$List$member, 'ring', b.c0);
						},
						beads));
			case 3:
				return k(
					$elm$core$List$length(
						A2(
							$elm$core$List$filter,
							function ($) {
								return $.bR;
							},
							A2($author$project$Timeline$spans, clock, beads))));
			case 4:
				return k(
					$elm$core$List$length(
						A2(
							$elm$core$List$filter,
							function (g) {
								return !_Utils_eq(g.bI, $elm$core$Maybe$Nothing);
							},
							$author$project$Agile$epicGroups(beads))));
			case 5:
				return k(
					$elm$core$List$length(
						A2(
							$elm$core$List$filter,
							function (g) {
								return !_Utils_eq(g.bI, $elm$core$Maybe$Nothing);
							},
							$author$project$Agile$epicGroups(beads))));
			case 6:
				return A2(
					$elm$core$Maybe$withDefault,
					'0',
					A2(
						$elm$core$Maybe$map,
						A2(
							$elm$core$Basics$composeR,
							function ($) {
								return $.bD;
							},
							A2($elm$core$Basics$composeR, $elm$core$List$length, k)),
						$elm$core$List$head(
							A3($author$project$Stats$lanes, boards, 6, beads))));
			case 7:
				return A2(
					$elm$core$Maybe$withDefault,
					'0',
					A2(
						$elm$core$Maybe$map,
						A2(
							$elm$core$Basics$composeR,
							function ($) {
								return $.bD;
							},
							A2($elm$core$Basics$composeR, $elm$core$List$length, k)),
						$elm$core$List$head(
							A3($author$project$Stats$lanes, boards, 7, beads))));
			case 8:
				return k(
					$elm$core$List$sum(
						A2(
							$elm$core$List$map,
							function ($) {
								return $.cH;
							},
							A2($author$project$Agile$flow, today, beads).dM)));
			case 10:
				return k(
					$author$project$Stats$outcomes(beads));
			case 11:
				return '$';
			case 13:
				return '';
			case 14:
				return '';
			default:
				return k(
					$elm$core$List$length(
						A2($author$project$Stats$quickWins, boards, beads)));
		}
	});
var $author$project$Main$viewTabs = function (model) {
	var beads = function () {
		var _v0 = model.bD;
		if (_v0.$ === 2) {
			var bs = _v0.a;
			return bs;
		} else {
			return _List_Nil;
		}
	}();
	var tab = function (v) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('tab', true),
							_Utils_Tuple2(
							'current',
							_Utils_eq(v, model.b))
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Main$GoView(v))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('tabname')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Keys$viewName(v))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('tabcount')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A6(
								$author$project$Stats$tab,
								model.az,
								$author$project$Main$clockOf(model),
								v,
								beads,
								model.aq,
								model.D))
						]))
				]));
	};
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('tabs')
			]),
		A2($elm$core$List$map, tab, $author$project$Main$viewOrder));
};
var $author$project$Main$ThemeInput = function (a) {
	return {$: 40, a: a};
};
var $author$project$Main$ThemePick = function (a) {
	return {$: 43, a: a};
};
var $author$project$Main$ThemeCancel = {$: 47};
var $author$project$Main$ThemeConfirm = {$: 42};
var $author$project$Main$ThemeMove = function (a) {
	return {$: 41, a: a};
};
var $author$project$Main$themeKeys = A2(
	$elm$json$Json$Decode$andThen,
	function (_v0) {
		var k = _v0.a;
		var ctrl = _v0.b;
		var _v1 = _Utils_Tuple2(k, ctrl);
		_v1$6:
		while (true) {
			switch (_v1.a) {
				case 'Escape':
					return $elm$json$Json$Decode$succeed($author$project$Main$ThemeCancel);
				case 'Enter':
					return $elm$json$Json$Decode$succeed($author$project$Main$ThemeConfirm);
				case 'ArrowDown':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$ThemeMove(1));
				case 'ArrowUp':
					return $elm$json$Json$Decode$succeed(
						$author$project$Main$ThemeMove(-1));
				case 'n':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$ThemeMove(1));
					} else {
						break _v1$6;
					}
				case 'p':
					if (_v1.b) {
						return $elm$json$Json$Decode$succeed(
							$author$project$Main$ThemeMove(-1));
					} else {
						break _v1$6;
					}
				default:
					break _v1$6;
			}
		}
		return $elm$json$Json$Decode$fail('typing');
	},
	A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool)));
var $author$project$Main$viewThemePicker = function (model) {
	var _v0 = model.L;
	if (_v0.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var p = _v0.a;
		var row = F2(
			function (i, s) {
				return A2(
					$elm$html$Html$div,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('hit', true),
										_Utils_Tuple2(
										'current',
										_Utils_eq(i, p.k))
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Main$ThemePick(i))
							]),
						_Utils_eq(i, p.k) ? _List_fromArray(
							[
								$elm$html$Html$Attributes$id('theme-sel')
							]) : _List_Nil),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitid')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(s.A)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hitfield')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(s.fh + (' ' + s.fv))
								]))
						]));
			});
		var hits = A2($author$project$Theme$search, p.t, model.aS);
		var rows = A2(
			$elm$core$List$filterMap,
			function (_v1) {
				var i = _v1.a;
				var idx = _v1.b;
				return A2(
					$elm$core$Maybe$map,
					row(i),
					$elm$core$List$head(
						A2($elm$core$List$drop, idx, model.aS)));
			},
			A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, hits));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('finder')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('finderbox')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('findhead')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('findmode')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('THEME')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('live preview · Enter keep · Esc restore')
										]))
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$id('theme-picker'),
									$elm$html$Html$Attributes$value(p.t),
									$elm$html$Html$Attributes$placeholder('type to filter themes'),
									$elm$html$Html$Attributes$autocomplete(false),
									$elm$html$Html$Events$onInput($author$project$Main$ThemeInput),
									A2($elm$html$Html$Events$on, 'keydown', $author$project$Main$themeKeys)
								]),
							_List_Nil),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('hits'),
									$elm$html$Html$Attributes$id('theme-hits')
								]),
							$elm$core$List$isEmpty(hits) ? _List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dim hitnone')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('no theme matches')
										]))
								]) : rows),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dim findfoot')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('↑ ↓ or Ctrl+p Ctrl+n preview · Enter keep · Esc restore')
								]))
						]))
				]));
	}
};
var $author$project$Main$viewToasts = function (model) {
	return $elm$core$List$isEmpty(model.O) ? $elm$html$Html$text('') : A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('toasts')
			]),
		A2(
			$elm$core$List$map,
			function (t) {
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('toast'),
							$elm$html$Html$Events$onClick(
							A2($author$project$Main$GotoBead, t.ah.ch, t.ah.bY))
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('chip')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(t.ah.eB)
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('id')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(' ' + (t.ah.ch + (':' + (t.ah.bY + ' '))))
								])),
							$elm$html$Html$text(t.ah.aR)
						]));
			},
			model.O));
};
var $author$project$Main$view = function (model) {
	var themeCss = A2(
		$elm$core$Maybe$withDefault,
		'',
		A2(
			$elm$core$Maybe$map,
			$author$project$Theme$css,
			$elm$core$List$head(
				A2($elm$core$List$drop, model.ay, model.aS))));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('root')
			]),
		_List_fromArray(
			[
				A3(
				$elm$html$Html$node,
				'style',
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text(themeCss)
					])),
				$author$project$Main$viewBar(model),
				$author$project$Main$viewTabs(model),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('app')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('sidebar')
							]),
						A2(
							$author$project$Main$loaded,
							model.V,
							$author$project$Main$viewRepos(model.c))),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('main'),
								$elm$html$Html$Attributes$id('main'),
								A2(
								$elm$html$Html$Events$on,
								'dblclick',
								A2(
									$elm$json$Json$Decode$map,
									function (_v0) {
										return $author$project$Main$Open;
									},
									A2($elm$json$Json$Decode$field, 'target', $author$project$Widgets$insideSel)))
							]),
						$author$project$Main$viewMain(model)),
						$author$project$Main$viewDetail(model)
					])),
				$author$project$Main$viewFlash(model),
				$author$project$Main$viewPopup(model),
				$author$project$Main$viewFinder(model),
				$author$project$Main$viewThemePicker(model),
				$author$project$Main$viewAllKeys(model),
				$author$project$Main$viewToasts(model),
				$author$project$Main$viewNotes(model),
				$author$project$Main$viewPalette(model),
				$author$project$Main$viewSettings(model)
			]));
};
var $author$project$Main$main = $elm$browser$Browser$element(
	{
		ey: function (flags) {
			return _Utils_Tuple2(
				{
					aZ: false,
					bD: $author$project$Main$Loading,
					D: $elm$core$Dict$empty,
					bc: $author$project$Main$Loading,
					m: $elm$core$Maybe$Nothing,
					c: $elm$core$Maybe$Nothing,
					bg: $elm$core$Maybe$Nothing,
					v: $elm$core$Maybe$Nothing,
					I: $elm$core$Maybe$Nothing,
					bG: _List_Nil,
					r: $elm$core$Maybe$Nothing,
					g: $elm$core$Maybe$Nothing,
					bj: $elm$core$Maybe$Nothing,
					bk: $elm$core$Maybe$Nothing,
					aq: $author$project$Layout$empty,
					ar: false,
					bn: $elm$core$Maybe$Nothing,
					bL: $author$project$Main$Loading,
					bs: $elm$core$Maybe$Nothing,
					a4: _List_Nil,
					ak: false,
					K: 0,
					aa: 0,
					C: $elm$core$Maybe$Nothing,
					w: _List_Nil,
					aO: _List_Nil,
					L: $elm$core$Maybe$Nothing,
					bv: _List_Nil,
					V: $author$project$Main$Loading,
					aP: _List_Nil,
					bS: false,
					F: $elm$core$Maybe$Nothing,
					ad: 0,
					aQ: _List_Nil,
					G: A2(
						$elm$core$Result$withDefault,
						$author$project$Settings$default,
						A2(
							$elm$core$Result$map,
							$author$project$Settings$decode,
							A2($elm$json$Json$Decode$decodeValue, $elm$json$Json$Decode$string, flags))),
					R: $elm$core$Maybe$Nothing,
					f: $elm$core$Maybe$Nothing,
					ay: 0,
					aS: _List_Nil,
					O: _List_Nil,
					az: 0,
					dG: $elm$core$Maybe$Nothing,
					aV: 0,
					aB: $elm$core$Maybe$Nothing,
					b: 1,
					bB: 0,
					aD: $author$project$Timeline$defaultZoom
				},
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[$author$project$Main$getRepos, $author$project$Main$getThemes, $author$project$Main$getClock])));
		},
		fg: function (model) {
			return $elm$core$Platform$Sub$batch(
				_Utils_ap(
					_List_fromArray(
						[
							$elm$browser$Browser$Events$onKeyDown($author$project$Main$keyDecoder),
							$elm$browser$Browser$Events$onKeyDown($author$project$Main$ctrlK),
							A2($elm$time$Time$every, 2000, $author$project$Main$Tick)
						]),
					_Utils_ap(
						$elm$core$List$isEmpty(model.O) ? _List_Nil : _List_fromArray(
							[
								A2($elm$time$Time$every, 1000, $author$project$Main$ToastTick)
							]),
						_Utils_ap(
							(model.G.by > 0) ? _List_fromArray(
								[
									A2($elm$time$Time$every, 60000, $author$project$Main$TokenTick)
								]) : _List_Nil,
							(!_Utils_eq(model.I, $elm$core$Maybe$Nothing)) ? _List_fromArray(
								[
									$elm$browser$Browser$Events$onMouseMove(
									A2(
										$elm$json$Json$Decode$map,
										$author$project$Main$DragMove,
										A2($elm$json$Json$Decode$field, 'pageX', $elm$json$Json$Decode$float))),
									$elm$browser$Browser$Events$onMouseUp(
									$elm$json$Json$Decode$succeed($author$project$Main$DragEnd))
								]) : _List_Nil))));
		},
		fs: $author$project$Main$update,
		b: $author$project$Main$view
	});
_Platform_export({'Main':{'init':$author$project$Main$main($elm$json$Json$Decode$value)(0)}});}(this));