function volume_sphere() {
    //Write your code here
	let radius = document.getElementById('radius')
	let r = parseFloat(radius.value)
	let volume = document.getElementById('volume')
	if(isNaN(r) || r<0){
		volume.value = 'NaN'
		return
	}else{
		let vol = (4 / 3) * Math.PI * Math.pow(r, 3);
		volume.value = vol.toFixed(4) 
	}
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
