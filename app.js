function add(a, b) {
	let result = a + b;
	return result;
}

document.getElementById('demo1').innerHTML = add(10, 5);
document.getElementById('demo2').innerHTML = add(10, 50);
document.getElementById('demo3').innerHTML = add(10, 500);
document.getElementById('demo4').innerHTML = add(10, 5000);
document.getElementById('demo5').innerHTML = add(10, 50000);