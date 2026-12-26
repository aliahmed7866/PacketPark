// The worker embeds escaped JSON only. Keep profile data out of script source.
window.parkMember=JSON.parse(document.getElementById('memberData').textContent)
