"""Spoken forms stay separate from captions, which keep the technical spelling."""
import re

terms = {
    'IPv4':'I P version four', 'IPv6':'I P version six', 'ICMPv6':'I C M P version six',
    'AAAA':'quad A', 'CNAME':'C name', 'VLAN':'vee lan', 'VLANs':'vee lans',
    'Akamai':'Ah-kah-my', '443':'four forty three', 'MAC':'mack', 'ARP':'arp',
    'SYN-ACK':'sin ack', 'SYN':'sin', 'SLAAC':'slack', 'DMARC':'dee mark',
    'DHCPACK':'D H C P ack', 'Wi-Fi':'why fi', 'dm':'D M',
    '12:01':'twelve oh one', '12:03':'twelve oh three'
}
for word in 'OSI DNS DHCP VPN IP ID API AI HTTPS HCL TTL TCP UDP HCP RTO RPO SNI TLS CDN VM CLI MFA URL'.split():
    terms[word]=' '.join(word)

pattern = re.compile(r'\b('+'|'.join(map(re.escape, sorted(terms,key=len,reverse=True)))+r')\b')

def pronounce(line):
    s = pattern.sub(lambda m: terms[m[0]], line).replace('*.','star dot ')
    s = re.sub(r'(?<=\w)\.(?=[a-z])',' dot ',s)
    s = re.sub(r'/(\d+)\b',r' slash \1',s)
    s = re.sub(r'(\d+) ms\b',r'\1 milliseconds',s)
    s = re.sub(r'(\d+) (k?)m\b',lambda m:m[1]+(' kilometres' if m[2] else ' metres'),s)
    return s.replace(' init ', ' innit ').replace('Init ', 'Innit ').replace('’',"'").strip()

def phrasing(name, line):
    # Keep short connected thoughts together. Leave a beat after a question
    # and between long sentences so a listener can look at the diagram.
    parts = re.split(r'(?<=[.!?])\s+',line)
    if len(line)<105 and '?' not in line[:-1]:
        parts=[line]
    for i,part in enumerate(parts):
        dense=bool(re.search(r'\b[A-Z]{2,}|\d|/|\bIPv',part))
        pace=.94 if dense else .97 if part.endswith('?') or name.endswith('-why') else 1.0
        pause=0 if i==len(parts)-1 else .31 if part.endswith('?') else .21
        yield pronounce(part),pace,pause
