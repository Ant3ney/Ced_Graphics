const canvas = document.querySelector("canvas");
const ctx = canvas.getContext('2d');


const tri = [
	[-1, -1, 2],
	[-1, 1, 2],
	[1, 0, 2]
];

const origin = [0, 0, 0];
const direction = [0, 0, 1];

	console.log({determineate1, determineate2, determineate3});

const molAns = moller(origin, direction, tri);

console.log({molAns});

function moller(o, dir, tri) {
	return cramer([
		[-dir[0], tri[1][0] - tri[0][0], tri[2][0] - tri[0][0]],
		[-dir[1], tri[1][1] - tri[0][1], tri[2][1] - tri[0][1]],
		[-dir[2], tri[1][2] - tri[0][2], tri[2][2] - tri[0][2]]
	], [o[0] - tri[0][0], o[1] - tri[0][1], o[2] - tri[0][2]]);
}

function cramer(mtxA, mtxB) {
	const detBase = determinate3x3(mtxA)	
	const detX = determinate3x3([
		[mtxB[0], mtxA[0][1], mtxA[0][2]],
		[mtxB[1], mtxA[1][1], mtxA[1][2]],
		[mtxB[2], mtxA[2][1], mtxA[2][2]],
	]);

	const detY = determinate3x3([
		[mtxA[0][0], mtxB[0], mtxA[0][2]],
		[mtxA[1][0], mtxB[1], mtxA[1][2]],
		[mtxA[2][0], mtxB[2], mtxA[2][2]],
	]);

	
	const detZ = determinate3x3([
		[mtxA[0][0], mtxA[0][1], mtxB[0]],
		[mtxA[1][0], mtxA[1][1], mtxB[1]],
		[mtxA[2][0], mtxA[2][1], mtxB[2]],
	]);

	return detBase ? [detX / detBase, detY  / detBase, detZ / detBase] : null;
}

function loop() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);


	const cubeMesh = Mesh(ctx,
		[
			new Triangle(
				new Point(0, 0, 0),
				new Point(0, 1, 0),
				new Point(1, 1, 0)),
			new Triangle(
				new Point(0, 0, 0),
				new Point(1, 1, 0),
				new Point(1, 0, 1)),
			new Triangle(
				new Point(0, 0, 1),
				new Point(0, 1, 1),
				new Point(0, 1, 0)),
			new Triangle(
				new Point(0, 0, 1),
				new Point(0, 1, 0),
				new Point(0, 0, 0)),
			new Triangle(
				new Point(0, 0, 1),
				new Point(0, 1, 1),
				new Point(1, 1, 1)),
			new Triangle(
				new Point(0, 0, 1),
				new Point(1, 1, 1),
				new Point(1, 0, 1)),
			new Triangle(
				new Point(1, 0, 0),
				new Point(1, 1, 0),
				new Point(1, 1, 1)),
			new Triangle(
				new Point(1, 0, 0),
				new Point(1, 1, 0),
				new Point(1, 0, 1)),
			new Triangle(
				new Point(0, 1, 0),
				new Point(0, 1, 1),
				new Point(1, 1, 1)),
			new Triangle(
				new Point(0, 1, 0),
				new Point(1, 1, 1),
				new Point(1, 1, 0)),
			new Triangle(
				new Point(0, 0, 0),
				new Point(0, 0, 1),
				new Point(1, 0, 1)),
			new Triangle(
				new Point(0, 0, 0),
				new Point(1, 0, 1),
				new Point(1, 0, 0))
		]);





	requestAnimationFrame(loop);
}

function determinate2x2(mtx) {
	const a = mtx[0][0];
	const b = mtx[0][1];
	const c = mtx[1][0];
	const d = mtx[1][1];

	return (a * d) - (c * b);
}

function determinate3x3(mtx) {
	const a = mtx[0][0];
	const b = mtx[0][1];
	const c = mtx[0][2];

	const j = [[
			mtx[1][1], mtx[1][2]
	], [
			mtx[2][1], mtx[2][2]
	]];

	const k = [[
			mtx[1][0], mtx[1][2]
	], [
			mtx[2][0], mtx[2][2]
	]];

	const l = [[
			mtx[1][0], mtx[1][1]
	], [
			mtx[2][0], mtx[2][1]
	]];

	const m = determinate2x2(j);
	const n = determinate2x2(k);
	const o = determinate2x2(l);

	return (a * m) - (b * n) + (c * o);
}


class Mesh {
	constructor(ctx, triangles) {
		this.triangles = triangles;
	}

	
}

class Point {
	constructor(x, y, z) {
		this.x = x;
		this.y = y;
		this.z = z;
	}
}

class Triangle {
	constructor(p1, p2, p3) {
		this.p1 = p1;
		this.p2 = p2;
		this.p3 = p3;
	}
}
