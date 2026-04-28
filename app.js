const resources = [
{ id: 1, type: "ambulance", location: "A", available: true },
{ id: 2, type: "food", location: "B", available: true },
{ id: 3, type: "rescue", location: "C", available: true }
];

const form = document.getElementById("requestForm");
const statusList = document.getElementById("statusList");

form.addEventListener("submit", function(e) {
e.preventDefault();

const type = document.getElementById("type").value;
const location = document.getElementById("location").value;

const resource = resources.find(r => r.type === type && r.available);

const li = document.createElement("li");

if (resource) {
resource.available = false;

li.textContent = "Assigned: " + type + " from " + resource.location + " to " + location;
statusList.appendChild(li);

setTimeout(function() {
  li.textContent = "On the way: " + type + " to " + location;
}, 2000);

setTimeout(function() {
  li.textContent = "Completed: " + type + " reached " + location;
  resource.available = true;
}, 5000);

} else {
li.textContent = "No " + type + " available";
statusList.appendChild(li);
}
});
