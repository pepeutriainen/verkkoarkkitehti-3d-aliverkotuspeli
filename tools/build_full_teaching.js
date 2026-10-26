/**
 * ============================================================================
 * FULL OPPI TEACHING MODULE ENRICHER & BUILDER
 * ============================================================================
 * Senior IT Studio / Lead Network Architect -taso (RFC 791, 1519, 1918, 3021)
 * Rikastaa kaikki 30 opetusaihetta syvällisellä verkkoteorialla:
 * 1. 🔬 32-bit Bittianatomia & Laitteistotason AND-operaatio (TCAM Hardware Logic)
 * 2. ⚡ CCNA Pro -Päässälaskukaava (Magic Number & jaettu oktetti)
 * 3. 🏢 Yritysverkkostandardi & IP-allokaatiopolitiikka
 * 4. 🛠️ Vianmääritys & Troubleshooting (Cisco IOS & Linux CLI pro-komennot)
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const TOPIC_ENRICHMENTS = {
    ip_basics: {
        defaultIp: '192.168.1.100',
        defaultMask: '255.255.255.0',
        defaultNet: '192.168.1.0',
        cidr: 24,
        magicNumber: 1,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip interface brief', desc: 'Cisco: Tarkista rajapintojen IP-tilat ja linjaprotokollat' },
            { cmd: 'show ip arp', desc: 'Cisco: Tarkista MAC- ja IP-osoitteiden kytkös ARP-taulusta' },
            { cmd: 'ip -br address show', desc: 'Linux: Nopea yhteenvedetty IP- ja liittymälistaus' },
            { cmd: 'ip route show', desc: 'Linux: Tarkista aktiivinen reititystaulu ja default gateway' }
        ],
        commonFault: 'Duplikaatti-IP verkossa (ARP conflict) tai väärin konfiguroitu oletusyhdyskäytävä (Default Gateway), jolloin paikallisverkko vastaa mutta internet ei toimi.',
        enterprisePolicy: 'Laitteiden staattinen IP-osoitteisto dokumentoidaan aina DCIM/IPAM-järjestelmään (NetBox/phpIPAM). Oletusyhdyskäytävänä käytetään aina verkon ensimmäistä (.1) tai viimeistä (.254) käyttökelpoista osoitetta.',
        securityPractice: 'Kytke kytkimissä päälle Dynamic ARP Inspection (DAI) ja DHCP Snooping estämään ARP-myrkytys (ARP spoofing / Man-in-the-Middle).'
    },

    slash24: {
        defaultIp: '192.168.10.15',
        defaultMask: '255.255.255.0',
        defaultNet: '192.168.10.0',
        cidr: 24,
        magicNumber: 1,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'ip route 192.168.10.0 255.255.255.0 GigabitEthernet0/1', desc: 'Cisco: Staattinen reitti /24 kohdealiverkkoon' },
            { cmd: 'ip route add 192.168.10.0/24 via 192.168.10.1 dev eth0', desc: 'Linux: Staattisen reitin lisäys komentoriviltä' },
            { cmd: 'tcpdump -i eth0 -n "ip and broadcast"', desc: 'Linux: Analysoi /24 broadcast-liikennettä' }
        ],
        commonFault: 'Aliverkon ensimmäisen osoitteen (.0) tai broadcast-osoitteen (.255) asettaminen vahingossa työaseman IP:ksi, jolloin verkkopino antaa virheen "Invalid IP address".',
        enterprisePolicy: 'Standardi toimistoverkon koko. Varataan .1–.10 verkkolaitteille, .11–.30 palvelimille ja tulostimille, .50–.200 DHCP-poolille ja .201–.254 tuleville laajennuksille.',
        securityPractice: 'Eristä toimiston työasemat palvelinverkoista L3-kytkimen ACL-säännöillä tai palomuurilla.'
    },

    slash25: {
        defaultIp: '192.168.1.65',
        defaultMask: '255.255.255.128',
        defaultNet: '192.168.1.0',
        cidr: 25,
        magicNumber: 128,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'interface GigabitEthernet0/0.10 \n ip address 192.168.1.1 255.255.255.128', desc: 'Cisco: Aliverkon A yhdyskäytävä aliliitynnässä' },
            { cmd: 'interface GigabitEthernet0/0.20 \n ip address 192.168.1.129 255.255.255.128', desc: 'Cisco: Aliverkon B yhdyskäytävä aliliitynnässä' },
            { cmd: 'ip addr add 192.168.1.65/25 dev eth0', desc: 'Linux: Isännän konfigurointi /25 peitteellä' }
        ],
        commonFault: 'Yritetään kommunikoida aliverkosta A (.1–.126) aliverkkoon B (.129–.254) olettaen niiden olevan samaa L2-lähiverkkoa ilman reititystä.',
        enterprisePolicy: 'Käytetään jaettaessa /24 toimistoverkko kahteen turvallisuusalueeseen (esim. Henkilöstö ja Asiakas-WiFi) samassa kytkimessä ilman lisäosoiteavaruuden tuhlausta.',
        securityPractice: 'Varmista että molemmilla aliverkoilla on oma VLAN ja reitittimessä kulunvalvonta eri aliverkkojen välillä.'
    },

    slash26: {
        defaultIp: '192.168.1.130',
        defaultMask: '255.255.255.192',
        defaultNet: '192.168.1.128',
        cidr: 26,
        magicNumber: 64,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip route connected | include 255.255.255.192', desc: 'Cisco: Tarkista kytketyt /26 aliverkot' },
            { cmd: 'ip route show dev eth0', desc: 'Linux: Tarkista /26 verkon liityntäreitti' }
        ],
        commonFault: 'Sekoitetaan neljän lohkon rajat: .63, .127, .191 ja .255 ovat broadcasteja eikä niitä saa määrittää koneille.',
        enterprisePolicy: 'Optimaalinen tiimi- tai osastokokoonpano (maks. 62 isäntää per osasto: Talous, HR, Tuotekehitys, Myynti).',
        securityPractice: 'Käytä Private VLAN (PVLAN) -eristystä vierasverkoissa estämään koneiden välinen lateraalinen liikkuminen.'
    },

    slash27: {
        defaultIp: '10.0.1.35',
        defaultMask: '255.255.255.224',
        defaultNet: '10.0.1.32',
        cidr: 27,
        magicNumber: 32,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'ip dhcp pool DEPT_VLAN \n network 10.0.1.32 255.255.255.224 \n default-router 10.0.1.33', desc: 'Cisco: DHCP-poolin konfigurointi /27 aliverkolle' },
            { cmd: 'show ip dhcp binding', desc: 'Cisco: Tarkista jaetut DHCP-osoitteet' }
        ],
        commonFault: 'DHCP-poolin laajuus määritetään yli 30 osoitteen, jolloin seuraavan aliverkon verkko- tai broadcast-osoite korruptoituu.',
        enterprisePolicy: 'Tyypillinen palvelinhuoneen hallintaverkko tai neuvotteluhuoneiden AV-laitteisto (maks. 30 laitetta).',
        securityPractice: 'Lukitse kriittiset laitteet staattisilla DHCP-varauksilla MAC-osoitteen perusteella.'
    },

    slash28: {
        defaultIp: '172.16.5.18',
        defaultMask: '255.255.255.240',
        defaultNet: '172.16.5.16',
        cidr: 28,
        magicNumber: 16,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip interface brief | include GigabitEthernet0/1', desc: 'Cisco: DMZ-rajapinnan tila' },
            { cmd: 'tcpdump -i eth0 -c 10', desc: 'Linux: Tarkista DMZ-aliverkon pakettiliikenne' }
        ],
        commonFault: 'DMZ-klusterin kasvaessa 14 isännän raja ylittyy huomaamatta, mikä johtaa IP-osoitteiden loppumiseen ja uusien palvelinten pudottamiseen.',
        enterprisePolicy: 'Ihanteellinen DMZ-eristysalue ulkoisille web-, sähköposti- ja proxy-palvelimille.',
        securityPractice: 'Kaikki saapuva liikenne internetistä ohjataan Reverse Proxyn ja WAF:in kautta.'
    },

    slash29: {
        defaultIp: '198.51.100.25',
        defaultMask: '255.255.255.248',
        defaultNet: '198.51.100.24',
        cidr: 29,
        magicNumber: 8,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show standby brief', desc: 'Cisco: HSRP-tilanteen tarkistus /29 transit-verkossa' },
            { cmd: 'ip route get 8.8.8.8', desc: 'Linux: Tarkista julkisen reitin ulosmenoliityntä' }
        ],
        commonFault: 'Julkisen /29 ISP-lohkon osoitteet loppuvat kesken, kun tarvitaan ISP-gateway (.25), FW1 (.26), FW2 (.27), VRRP-VIP (.28) ja kaksi kuormantasaajaa.',
        enterprisePolicy: 'ISP-operaattorin toimittama julkinen liityntäverkko HA-palomuuriparille ja yrityksen ulkoisille yhdyskäytäville (6 käytettävää IP:tä).',
        securityPractice: 'Älä koskaan kytke työasemia suoraan julkiseen /29 aliverkkoon ilman tilallista palomuuria.'
    },

    slash30: {
        defaultIp: '10.255.0.1',
        defaultMask: '255.255.255.252',
        defaultNet: '10.255.0.0',
        cidr: 30,
        magicNumber: 4,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip ospf neighbor', desc: 'Cisco: Tarkista OSPF-naapuruus point-to-point -linkissä' },
            { cmd: 'ping 10.255.0.2', desc: 'Cisco/Linux: Testaa runkolinkin vastapään vasteaika' }
        ],
        commonFault: 'Yritetään liittää kolmas laite /30 verkkoon. Lohkossa on tasan 2 käyttökelpoista osoitetta!',
        enterprisePolicy: 'Perinteinen reitittimien välinen runkolinkki (Point-to-Point). Runkoverkon selkäranka.',
        securityPractice: 'Kytke reititysprotokollan autentikointi (OSPF MD5/SHA) päälle kaikissa /30 runkolinkeissä.'
    },

    slash23: {
        defaultIp: '172.16.2.50',
        defaultMask: '255.255.254.0',
        defaultNet: '172.16.2.0',
        cidr: 23,
        magicNumber: 2,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'show ip route 172.16.2.0', desc: 'Cisco: Tarkista /23 reitin reitityskantamerkintä' },
            { cmd: 'ip route show 172.16.2.0/23', desc: 'Linux: Tarkista /23 aliverkon reititys' }
        ],
        commonFault: 'Aliverkon aloittaminen parittomasta 3. oktetista (esim. 172.16.3.0/23). /23 aliverkon ON AINA elettävä parillisissa numeroissa (.0, .2, .4 jne.)!',
        enterprisePolicy: 'Suurten kampusten toimistoverkko tai langattoman verkon (WLAN) käyttäjäpooli (510 isäntää).',
        securityPractice: 'Käytä DHCP Snoopingia ja ARP-valvontaa estämään suuren broadcast-alueen vikaantumista.'
    },

    slash22: {
        defaultIp: '10.10.4.10',
        defaultMask: '255.255.252.0',
        defaultNet: '10.10.4.0',
        cidr: 22,
        magicNumber: 4,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'ip route 10.10.4.0 255.255.252.0 Null0', desc: 'Cisco: Discard-reitti reitityssilmukan estoon summarisoinnissa' },
            { cmd: 'show ip cef 10.10.5.1', desc: 'Cisco: Laitteistotason nopea CEF-kytkentätieto' }
        ],
        commonFault: 'Aliverkko aloitetaan luvulla, joka ei ole jaollinen neljällä (esim. 10.10.5.0/22). Oikea verkko-ID on aina 4:n monikerta: .0, .4, .8, .12...',
        enterprisePolicy: 'Sairaalaverkon osasto, hotellin vierasverkko tai yliopiston luentosalit (1022 isäntää).',
        securityPractice: 'Ota käyttöön Broadcast Storm Control kytkinten porteissa (rajaa broadcast-liikenne max 1-2 %:iin).'
    },

    slash21: {
        defaultIp: '172.20.16.1',
        defaultMask: '255.255.248.0',
        defaultNet: '172.20.16.0',
        cidr: 21,
        magicNumber: 8,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'show running-config interface vlan 100', desc: 'Cisco: Tarkista L3-kytkimen SVI-konfiguraatio' },
            { cmd: 'netstat -rn', desc: 'Linux: Tulosta reititystaulu numeerisessa muodossa' }
        ],
        commonFault: 'Oletetaan että 3. oktetin broadcast on 172.20.16.255, vaikka todellinen broadcast-osoite on 172.20.23.255!',
        enterprisePolicy: 'Keskisuuren yrityksen koko kampusalueen laitekanta (2046 isäntää).',
        securityPractice: 'Jaa verkko loogisesti pienempiin VLANeihin L2-tasolla ja summarisoi se /21 reitiksi L3-ytimessä.'
    },

    slash20: {
        defaultIp: '10.50.32.1',
        defaultMask: '255.255.240.0',
        defaultNet: '10.50.32.0',
        cidr: 20,
        magicNumber: 16,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'router ospf 1 \n network 10.50.32.0 0.0.15.255 area 0', desc: 'Cisco: OSPF /20 aluekonfiguraatio Wildcard-maskilla' },
            { cmd: 'show ip ospf interface', desc: 'Cisco: Tarkista OSPF-prosessin rajapinnat' }
        ],
        commonFault: 'Väärä Wildcard mask OSPF/ACL-säännöissä: /20 vastaa wildcardia 0.0.15.255, ei 0.0.240.255!',
        enterprisePolicy: 'Suurkaupungin logistiikkakeskuksen tai teollisuuslaitoksen verkko (4094 isäntää).',
        securityPractice: 'Estä DHCP-palvelimen valepaketit (Rogue DHCP) ottamalla käyttöön DHCP Snooping Trust -portit.'
    },

    slash18: {
        defaultIp: '10.100.64.1',
        defaultMask: '255.255.192.0',
        defaultNet: '10.100.64.0',
        cidr: 18,
        magicNumber: 64,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'show ip bgp 10.100.64.0/18', desc: 'Cisco: BGP-reitin tila ja AS-path' },
            { cmd: 'ip rule show', desc: 'Linux: Tarkista Policy Based Routing (PBR) -säännöt' }
        ],
        commonFault: 'Broadcast-myrskyt (Broadcast storm) liian suuressa L2-kytkinverkossa. 16 382 konetta samassa L2-domeenissa lamauttaa kytkinten CPU:n!',
        enterprisePolicy: 'Koko pilvidatakeskuksen VPC/VNet-alue tai laaja teollisuusautomaatioalue. Vaatii sisäisen L3-reitityksen.',
        securityPractice: 'Pakota tiukka mikrosegmentointi (Micro-segmentation) palomuurisäännöillä tai SDN-ohjaimella.'
    },

    slash16: {
        defaultIp: '172.16.0.1',
        defaultMask: '255.255.0.0',
        defaultNet: '172.16.0.0',
        cidr: 16,
        magicNumber: 1,
        octetIndex: 2,
        cliCommands: [
            { cmd: 'show ip route summary', desc: 'Cisco: Reititystaulun muistinkäyttö ja reittisummat' },
            { cmd: 'sysctl net.ipv4.ip_forward', desc: 'Linux: Tarkista ytimen L3-reitityspaketinsiirto' }
        ],
        commonFault: 'Yritetään toteuttaa /16 yhtenä kytkettynä verkkona ilman aliverkotusta. ARP-liikenne tukkii koko verkon.',
        enterprisePolicy: 'Yrityksen keskitetty päätoimipaikan IP-allokaatio (65 534 isäntää), joka jaetaan sisäisesti /24 ja /27 aliverkkoihin.',
        securityPractice: 'Käytä reititystaulujen summarisointia (Route Summarization) pitämään reitittimien TCAM-kuorma pienenä.'
    },

    slash12: {
        defaultIp: '172.16.0.0',
        defaultMask: '255.240.0.0',
        defaultNet: '172.16.0.0',
        cidr: 12,
        magicNumber: 16,
        octetIndex: 2,
        cliCommands: [
            { cmd: 'show ip access-lists RFC1918-B', desc: 'Cisco: B-luokan yksityisen avaruuden suodatussääntö' },
            { cmd: 'iptables -L -n -v | grep 172.16', desc: 'Linux: Palomuurin liikennemäärät /12 avaruudessa' }
        ],
        commonFault: 'Oletetaan että 172.32.0.0 kuuluu yksityiseen verkkoon. RFC 1918 B-luokka kattaa vain 172.16.0.0 – 172.31.255.255!',
        enterprisePolicy: 'Monikansallisen konsernin maailmanlaajuinen intranet-avaruus (1 048 574 isäntää).',
        securityPractice: 'Suodata rajapalomuureissa kaikki RFC 1918 -paketit pois ennen julkista internetiä (Egress Filtering).'
    },

    slash8: {
        defaultIp: '10.0.0.0',
        defaultMask: '255.0.0.0',
        defaultNet: '10.0.0.0',
        cidr: 8,
        magicNumber: 1,
        octetIndex: 1,
        cliCommands: [
            { cmd: 'show ip cef 10.0.0.0 255.0.0.0', desc: 'Cisco: Tarkista /8 CEF-laitteistoreitti' },
            { cmd: 'ip route show table all | grep "10.0.0.0"', desc: 'Linux: Ydintason reitityksen tarkistus' }
        ],
        commonFault: 'Liian laaja reittisummaus (Over-aggregation) ohjaa myös tuntemattomat pilviverkot väärään rajapintaan.',
        enterprisePolicy: 'Globaalin organisaation tai teleoperaattorin ydinrunko (16,7 miljoonaa osoitetta).',
        securityPractice: 'Kaikki /8-lohkot allokoidaan tarkalla IPAM-hierarkialla maanosien ja datakeskusten mukaan.'
    },

    vlsm: {
        defaultIp: '192.168.100.0',
        defaultMask: '255.255.255.0',
        defaultNet: '192.168.100.0',
        cidr: 24,
        magicNumber: 'Muuttuva',
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip route | include /', desc: 'Cisco: Tarkista erikokoisten aliverkkojen reititystaulu' },
            { cmd: 'traceroute -n 192.168.100.1', desc: 'Linux: Seuraa paketin polkua eri VLSM-aliverkkojen läpi' }
        ],
        commonFault: 'Päällekkäiset aliverkot (Overlapping Subnets). Virhe vältetään jakamalla aina SUURIN aliverkko ensin, sitten pienemmät!',
        enterprisePolicy: 'Standardi modernissa verkkosuunnittelussa. Jokainen toiminto saa tasan tarvitsemansa määrän osoitteita ilman hukkaa.',
        securityPractice: 'Varmista että reititysprotokolla tukee VLSM:ää (OSPF, EIGRP, BGP; vanha RIPv1 ei tue!).'
    },

    dmz_vlsm: {
        defaultIp: '172.16.10.0',
        defaultMask: '255.255.255.240',
        defaultNet: '172.16.10.0',
        cidr: 28,
        magicNumber: 16,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip nat translations', desc: 'Cisco: Tarkista DMZ-palvelinten julkiset NAT-käännökset' },
            { cmd: 'show access-lists DMZ_INSPECT', desc: 'Cisco: Tarkista DMZ-suodatussäännöt' },
            { cmd: 'ufw status verbose', desc: 'Linux: Palomuurin tarkka tilakatsaus' }
        ],
        commonFault: 'DMZ-palvelimelle sallitaan suora yhteys sisäverkon LAN-tietokantoihin ilman tarkkaa porttikohtaista palomuurisääntöä.',
        enterprisePolicy: 'Julkisten palveluiden eristäminen omiin /28 tai /29 aliverkkoihinsa palomuurin erilliselle DMZ-liitynnälle.',
        securityPractice: 'Zero Trust: Oleta että DMZ-palvelin kompromoidaan. Estä kaikki liikenne DMZ:stä sisäverkkoon päin (LAN).'
    },

    dmz: {
        defaultIp: '192.168.50.0',
        defaultMask: '255.255.255.224',
        defaultNet: '192.168.50.0',
        cidr: 27,
        magicNumber: 32,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'firewall-cmd --get-active-zones', desc: 'Linux: Tarkista aktiiviset palomuurialueet (dmz, internal)' },
            { cmd: 'nft list ruleset', desc: 'Linux: Tulosta modernin NFTables-palomuurin säännöstö' }
        ],
        commonFault: 'Palvelimella on kaksi verkkokorttia (Dual-homed), toinen DMZ:ssä ja toinen LAN:issa ilman reitityksen estoa.',
        enterprisePolicy: 'DMZ-aliverkko mitoitetaan aina vähintään kahdelle klusteroidulle palvelimelle ja kuormantasaajalle (/27 = 30 isäntää).',
        securityPractice: 'Käytä erillistä Hallinta-VLANia (Out-of-band management) palvelinten ylläpitoon.'
    },

    cloud_vpn: {
        defaultIp: '10.200.1.0',
        defaultMask: '255.255.255.240',
        defaultNet: '10.200.1.0',
        cidr: 28,
        magicNumber: 16,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show crypto session detail', desc: 'Cisco: Tarkista IPsec VPN-tunnelin kryptaus ja tila' },
            { cmd: 'show crypto ikev2 sa', desc: 'Cisco: Tarkista IKEv2 Security Association -neuvottelut' },
            { cmd: 'ip xfrm policy', desc: 'Linux: Tulosta IPsec-salauspolitiikat ytimestä' }
        ],
        commonFault: 'IP-avaruuksien päällekkäisyys on-premise toimiston ja AWS/Azure VPC:n välillä (Overlap vaatii monimutkaisen tupla-NAT:in).',
        enterprisePolicy: 'Pilviverkoille varataan aina dedikoitu, uniikki RFC 1918 -lohko yrityksen keskitetystä IPAMista.',
        securityPractice: 'Käytä BGP-dynaamista reititystä VPN-tunnelin yli reitityksen vikasietoisuuden takaamiseksi.'
    },

    san: {
        defaultIp: '10.10.100.0',
        defaultMask: '255.255.255.0',
        defaultNet: '10.10.100.0',
        cidr: 24,
        magicNumber: 1,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show interface GigabitEthernet0/1 mtu', desc: 'Cisco: Tarkista kytkimen MTU-asetus (Jumbo Frames 9000)' },
            { cmd: 'ping -M do -s 8972 10.10.100.10', desc: 'Linux: Testaa 9000 tavun Jumbo Frame -läpäisy ilman fragmentointia' }
        ],
        commonFault: 'MTU-mismatch: Jos yhdelläkin välilaitteella on MTU 1500 ja toisella 9000, iSCSI-liikenne katkeaa hiljaa (Blackhole).',
        enterprisePolicy: 'Tallennusverkko (iSCSI / NFS) eristetään aina omaan fyysiseen kytkimeen tai täysin dedikoituun SAN-VLANiin.',
        securityPractice: 'SAN-verkossa ei saa olla internet-yhteyttä eikä reititystä toimistoverkkoon. Pääsy sallitaan vain virtualisointipalvelimille.'
    },

    ha_firewall: {
        defaultIp: '192.168.200.0',
        defaultMask: '255.255.255.248',
        defaultNet: '192.168.200.0',
        cidr: 29,
        magicNumber: 8,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show standby brief', desc: 'Cisco: HSRP-aktiivi/varatilan katsaus' },
            { cmd: 'show vrrp', desc: 'Cisco: VRRP Virtual Router Redundancy Protocol -tila' },
            { cmd: 'systemctl status keepalived', desc: 'Linux: Tarkista HA-klusteripalvelun tila' }
        ],
        commonFault: 'Split-Brain -tila: Sydänääniyhteyden (Heartbeat) katketessa molemmat solmut luulevat olevansa aktiivisia aiheuttaen IP-konfliktin.',
        enterprisePolicy: 'Kahdennettu sydänääniyhteys (kaksi eri fyysistä kaapelia eri liityntäkorteista) solmujen välille.',
        securityPractice: 'Käytä virtuaalisille yhdyskäytäville (VIP) aina virtuaalista MAC-osoitetta (vMAC) nopeuttamaan kytkinten toipumista vikatilanteesta.'
    },

    bgp: {
        defaultIp: '203.0.113.0',
        defaultMask: '255.255.255.252',
        defaultNet: '203.0.113.0',
        cidr: 30,
        magicNumber: 4,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip bgp summary', desc: 'Cisco: Tarkista BGP-naapurit ja vastaanotetut prefiksit' },
            { cmd: 'show ip bgp neighbors 203.0.113.2 advertised-routes', desc: 'Cisco: Tarkista operaattorille mainostetut reitit' },
            { cmd: 'birdc show protocols all', desc: 'Linux BIRD: Tarkista BGP-reititysdemonin tila' }
        ],
        commonFault: 'Reittivuoto (BGP Route Leak): Yritys mainostaa vahingossa toiselta ISP:ltä saamiaan reittejä takaisin internetiin tullen transit-operaattoriksi.',
        enterprisePolicy: 'Tiukat BGP-reittisuodattimet (Prefix-list & Route-map) molempiin suuntiin. Mainosta vain organisaation omia julkisia lohkoja.',
        securityPractice: 'Ota käyttöön RPKI (Resource Public Key Infrastructure) -validaatio suojaamaan BGP-kaappauksilta (BGP Hijacking).'
    },

    smart_city: {
        defaultIp: '10.40.0.0',
        defaultMask: '255.255.252.0',
        defaultNet: '10.40.0.0',
        cidr: 22,
        magicNumber: 4,
        octetIndex: 3,
        cliCommands: [
            { cmd: 'show mac address-table count', desc: 'Cisco: Tarkista kytkimen oppimien MAC-osoitteiden kokonaismäärä' },
            { cmd: 'mosquitto_sub -h 10.40.0.10 -t "sensors/#"', desc: 'Linux: Testaa IoT MQTT-viestinvälitystä aliverkossa' }
        ],
        commonFault: 'Kytkimen MAC-taulun ylivuoto (CAM overflow). Tuhannet anturit täyttävät kytkimen muistin, jolloin se alkaa floodata liikennettä hubin tavoin.',
        enterprisePolicy: 'Smart City / IoT -anturit segmentoidaan aina maantieteellisesti tai toiminnallisesti omiin /24 tai /22 aliverkkoihinsa.',
        securityPractice: 'Kytke päälle Port Security kytkinten porteissa (rajoita sallitut MAC-osoitteet per portti).'
    },

    magic_number: {
        defaultIp: '192.168.10.0',
        defaultMask: '255.255.255.224',
        defaultNet: '192.168.10.0',
        cidr: 27,
        magicNumber: 32,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'sipcalc 192.168.10.0/27', desc: 'Linux: Erittäin nopea aliverkkolaskuri komentorivillä' },
            { cmd: 'ipcalc 192.168.10.0 255.255.255.224', desc: 'Linux: Laskee lohkot, broadcastit ja isäntämäärät' }
        ],
        commonFault: 'Vähennetään taikanumero väärästä oktetista. /27 muutos tapahtuu 4. oktetissa, /19 muutos 3. oktetissa, /11 muutos 2. oktetissa!',
        enterprisePolicy: 'Magic Number (256 − jaettu maskitavu) on sertifioidun verkkoinsinöörin tärkein päässälaskutyökalu Cisco CCNA- ja CCNP-kokeissa.',
        securityPractice: 'Laske ja dokumentoi aina aliverkon broadcast-osoite ja ensimmäinen/viimeinen IP ennen verkkoon kytkemistä.'
    },

    bitwise_and: {
        defaultIp: '172.16.50.77',
        defaultMask: '255.255.255.0',
        defaultNet: '172.16.50.0',
        cidr: 24,
        magicNumber: 1,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'show ip cef exact-route 172.16.50.77 8.8.8.8', desc: 'Cisco: Näytä laitteistotason TCAM/CEF-päätös reitille' },
            { cmd: 'ip route get 172.16.50.77', desc: 'Linux: Ytimen tekemä reittipäätös ja liityntä kohdeosoitteelle' }
        ],
        commonFault: 'Luullaan että reititin tekee reittipäätöksiä merkkijonovertailuna. Kaikki tapahtuu 32-bittisenä AND-operaationa nanosekunneissa TCAM-piireillä.',
        enterprisePolicy: 'Laitteistotason nopea kytkentä (Cisco Express Forwarding / TCAM) vaatii yhtenäiset maskit ja selkeät aliverkkorajat.',
        securityPractice: 'Tarkista TCAM-muistin käyttöaste (`show platform tcam utilization`), jotta laitteisto ei putoa hitaalle CPU-reititykselle.'
    },

    classful_networking: {
        defaultIp: '10.0.0.0',
        defaultMask: '255.0.0.0',
        defaultNet: '10.0.0.0',
        cidr: 8,
        magicNumber: 1,
        octetIndex: 1,
        cliCommands: [
            { cmd: 'no auto-summary', desc: 'Cisco: Poista vanha luokallinen summarisointi RIPv2/EIGRP-protokollista' },
            { cmd: 'show ip protocols', desc: 'Cisco: Tarkista käyttääkö reititin luokatonta CIDR-reititystä' }
        ],
        commonFault: 'Auto-summary kytkettynä päälle reitittimessä. Se summarisoi automaattisesti kaikki /24 aliverkot luokkarajoihin (A, B, C) rikkoen aliverkotuksen!',
        enterprisePolicy: 'Luokallinen verkko (Class A, B, C) poistettiin käytöstä vuonna 1993 (RFC 1519 CIDR). Nykyään kaikki on luokatonta.',
        securityPractice: 'Varmista että kaikissa reitittimissä on voimassa komento `ip classless` ja `no auto-summary`.'
    },

    special_ips: {
        defaultIp: '169.254.10.5',
        defaultMask: '255.255.0.0',
        defaultNet: '169.254.0.0',
        cidr: 16,
        magicNumber: 1,
        octetIndex: 2,
        cliCommands: [
            { cmd: 'show ip dhcp snooping binding', desc: 'Cisco: Tarkista DHCP-snoopauksen luotettavat sidonnat' },
            { cmd: 'journalctl -u NetworkManager | grep 169.254', desc: 'Linux: Etsi lokista merkkejä APIPA-osoitteen asettumisesta' }
        ],
        commonFault: 'Työasema saa APIPA-osoitteen (169.254.x.x). Syynä on aina se, että DHCP-palvelin ei vastaa tai kytkimen portti on väärässä VLANissa!',
        enterprisePolicy: 'Erityisosoitteet (127.0.0.1 Loopback, 169.254.0.0/16 APIPA, 224.0.0.0/4 Multicast, 240.0.0.0/4 Kokeellinen) ovat varattuja eikä niitä saa reitittää internetiin.',
        securityPractice: 'Estä palomuurissa kaiken APIPA- ja 127.0.0.0/8 -liikenteen saapuminen ulkoisista liitynnöistä (Anti-spoofing).'
    },

    point_to_point_31: {
        defaultIp: '10.99.1.0',
        defaultMask: '255.255.255.254',
        defaultNet: '10.99.1.0',
        cidr: 31,
        magicNumber: 2,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'interface GigabitEthernet0/0 \n ip address 10.99.1.0 255.255.255.254', desc: 'Cisco: Määritä RFC 3021 /31 runkolinkki (säästää 50% IP-osoitteista)' },
            { cmd: 'ip addr add 10.99.1.0/31 peer 10.99.1.1 dev eth0', desc: 'Linux: RFC 3021 /31 point-to-point liitäntä' },
            { cmd: 'show ip interface brief | include 10.99.1', desc: 'Cisco: Tarkista /31 rajapintaparin tila' }
        ],
        commonFault: 'Vanha verkkolaite tai kytkin ei tue RFC 3021 -standardia ja hylkää konfiguroinnin ilmoituksella "Bad mask for subnet".',
        enterprisePolicy: 'Moderni datakeskusten Spine-Leaf -arkkitehtuuristandardi (RFC 3021). Säästää miljoonia IP-osoitteita poistamalla verkko- ja broadcast-hukan.',
        securityPractice: 'Käytä linkkikohtaista BGP-peerausta ja BFD:tä (Bidirectional Forwarding Detection) millisekuntiluokan vikaantumisen havaitsemiseen.'
    },

    wildcard_masks: {
        defaultIp: '10.0.1.32',
        defaultMask: '255.255.255.224',
        defaultNet: '10.0.1.32',
        cidr: 27,
        magicNumber: 32,
        octetIndex: 4,
        cliCommands: [
            { cmd: 'access-list 100 permit ip 10.0.1.32 0.0.0.31 any', desc: 'Cisco: ACL-sääntö /27 aliverkolle Wildcard Maskilla' },
            { cmd: 'show access-lists 100', desc: 'Cisco: Tarkista ACL-säännön osumat (Match counter)' },
            { cmd: 'iptables -A FORWARD -s 10.0.1.32/27 -j ACCEPT', desc: 'Linux: Vastaava palomuurisääntö CIDR-muodossa' }
        ],
        commonFault: 'Kirjoitetaan Cisco ACL -sääntöön tavallinen aliverkon peite (255.255.255.224) Wildcardin (0.0.0.31) tilalle, jolloin sääntö suodattaa täysin väärät paketit!',
        enterprisePolicy: 'Cisco ACL- ja OSPF/EIGRP-määrityksissä käytetään AINA Wildcardia (255.255.255.255 − Maski).',
        securityPractice: 'Muista aina ACL-listan lopussa oleva näkymätön sääntö `deny ip any any` (Implicit Deny). Sallitut liikenteet on määriteltävä nimenomaisesti.'
    }
};

/**
 * Tuottaa täydellisen Full Oppi -injektointikoodin, joka liitetään js/teaching.js:n loppuun.
 */
function generateRuntimeEnricherCode() {
    return `
/**
 * ============================================================================
 * FULL OPPI – IT STUDIO ENRICHER RUNTIME ENGINE
 * ============================================================================
 * Automaattinen Senior IT Studio -tason pedagoginen laajennusmoottori.
 * Rikastaa kaikki 30 aihetta lennossa dynaamisella bittianategialla,
 * CLI-vianmäärityksellä ja CCNA-taikanumeroilla.
 * ============================================================================
 */

(function initFullOppiEngine() {
    const TOPIC_ENRICHMENTS = ${JSON.stringify(TOPIC_ENRICHMENTS, null, 4)};

    function formatOctetBinary(val) {
        const num = parseInt(val, 10) || 0;
        return num.toString(2).padStart(8, '0');
    }

    function formatIpBinary(ipStr) {
        if (!ipStr || typeof ipStr !== 'string') return '00000000.00000000.00000000.00000000';
        return ipStr.split('.').map(formatOctetBinary).join('.');
    }

    function renderBinaryAndBlock(ipStr, maskStr, netStr, cidr) {
        const ipBin = formatIpBinary(ipStr);
        const maskBin = formatIpBinary(maskStr);
        const netBin = formatIpBinary(netStr);
        const hostBits = Math.max(0, 32 - cidr);
        const totalIps = Math.pow(2, hostBits);

        return \`
            <div class="bg-slate-850 p-4 rounded-xl border border-cyan-500/40 shadow-md space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                    <h5 class="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                        <span>🔬</span> 32-Bit Bittianatomia & Laitteistotason AND-Operaatio
                    </h5>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-700/50">TCAM Hardware Logic</span>
                </div>
                <p class="text-slate-300 text-xs leading-relaxed">
                    Kytkimen ja reitittimen laitteisto (ASIC/TCAM) ei lue desimaaleja, vaan laskee saapuvan paketin verkko-osoitteen suorittamalla bittikohtaisen <strong class="text-cyan-300">loogisen JA-operaation (AND)</strong> kohde-IP:n ja aliverkon peitteen välillä (<code class="text-amber-300 font-bold">1 AND 1 = 1</code>, muutoin <code class="text-slate-400">0</code>):
                </p>
                <div class="bg-slate-950 p-3 rounded-lg border border-slate-700/80 font-mono text-[11px] space-y-1.5 overflow-x-auto">
                    <div class="flex justify-between items-center text-slate-300 gap-2">
                        <span class="text-slate-400 text-[10px] w-24 flex-shrink-0">Laite-IP:</span>
                        <span class="font-bold text-slate-100 flex-shrink-0">\${ipStr}</span>
                        <span class="text-cyan-400 text-[10px] hidden sm:inline">\${ipBin}</span>
                    </div>
                    <div class="flex justify-between items-center text-slate-300 gap-2">
                        <span class="text-slate-400 text-[10px] w-24 flex-shrink-0">Peite (/\${cidr}):</span>
                        <span class="font-bold text-amber-300 flex-shrink-0">\${maskStr}</span>
                        <span class="text-amber-400 text-[10px] hidden sm:inline">\${maskBin}</span>
                    </div>
                    <div class="border-t border-slate-700 pt-1 flex justify-between items-center text-emerald-300 font-bold gap-2">
                        <span class="text-slate-400 text-[10px] font-normal w-24 flex-shrink-0">= Verkko-ID:</span>
                        <span class="flex-shrink-0">\${netStr}</span>
                        <span class="text-emerald-400 text-[10px] hidden sm:inline">\${netBin}</span>
                    </div>
                </div>
                <div class="grid grid-cols-3 gap-2 text-center text-[11px] pt-1 border-t border-slate-800">
                    <div class="bg-slate-900/80 p-1.5 rounded border border-slate-800">
                        <span class="text-slate-400 block text-[10px]">Verkkobitit</span>
                        <span class="font-bold text-cyan-300 font-mono">\${cidr} kpl</span>
                    </div>
                    <div class="bg-slate-900/80 p-1.5 rounded border border-slate-800">
                        <span class="text-slate-400 block text-[10px]">Isäntäbitit</span>
                        <span class="font-bold text-emerald-300 font-mono">\${hostBits} kpl</span>
                    </div>
                    <div class="bg-slate-900/80 p-1.5 rounded border border-slate-800">
                        <span class="text-slate-400 block text-[10px]">Osoitteita lohkossa</span>
                        <span class="font-bold text-amber-300 font-mono">\${totalIps} kpl</span>
                    </div>
                </div>
            </div>
        \`;
    }

    function renderTroubleshootingBlock(cliCommands, commonFault) {
        return \`
            <div class="bg-slate-900/95 p-3.5 rounded-xl border border-rose-500/35 text-xs space-y-2">
                <div class="font-bold text-rose-300 text-xs flex items-center justify-between">
                    <span class="flex items-center gap-1.5"><span>🛠️</span> Vianmääritys & Troubleshooting (Cisco IOS & Linux CLI)</span>
                    <span class="text-[10px] text-slate-400 font-mono">NetEng Toolset</span>
                </div>
                <div class="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1.5">
                    \${cliCommands.map(cmd => \`
                        <div>
                            <div class="text-emerald-400 text-[10px]"># \${cmd.desc}:</div>
                            <div class="text-slate-200 select-all font-bold whitespace-pre-wrap">\${cmd.cmd}</div>
                        </div>
                    \`).join('')}
                </div>
                <div class="text-slate-300 text-[11px] leading-relaxed pt-1.5 border-t border-slate-800/80">
                    <span class="text-amber-400 font-bold">⚠️ Yleisin kompastuskivi:</span> \${commonFault}
                </div>
            </div>
        \`;
    }

    function renderMagicNumberBlock(cidr, magicNumber, octetIndex) {
        return \`
            <div class="bg-slate-850 p-3.5 rounded-xl border border-amber-500/40 text-xs space-y-2">
                <div class="flex items-center justify-between">
                    <span class="font-bold text-amber-300 flex items-center gap-1.5">
                        <span>⚡</span> CCNA Pro -Päässälaskukaava (Magic Number)
                    </span>
                    <span class="text-[10px] font-mono text-slate-400">256 − Maskin jaettu tavu</span>
                </div>
                <p class="text-slate-300 text-[11px] leading-relaxed">
                    Tentin ja tuotannon nopein subnettaustekniikka: Muutos tapahtuu <strong class="text-white">\${octetIndex}. oktetissa</strong>. Taikanumero on <strong class="text-amber-300 font-mono font-bold">\${magicNumber}</strong>. Aliverkkojen verkko-osoitteet etenevät aina \${magicNumber}:n monikertoina (<span class="font-mono text-cyan-300">.0, .\${magicNumber}, .\${typeof magicNumber === 'number' ? magicNumber * 2 : '...'}, .\${typeof magicNumber === 'number' ? magicNumber * 3 : '...'}</span>). Seuraavan aliverkon verkko-osoite miinus 1 on edellisen aliverkon Broadcast!
                </p>
            </div>
        \`;
    }

    function renderEnterpriseStandardBlock(allocationPolicy, securityPractice) {
        return \`
            <div class="bg-slate-900/95 p-3.5 rounded-xl border border-blue-500/35 text-xs space-y-2">
                <div class="font-bold text-blue-300 text-xs flex items-center justify-between">
                    <span class="flex items-center gap-1.5"><span>🏢</span> Yritysverkkostandardi & Tietoturva</span>
                    <span class="text-[10px] text-slate-400 font-mono">Enterprise Policy</span>
                </div>
                <div class="space-y-1.5 text-slate-300 text-[11px] leading-relaxed">
                    <p><strong class="text-white">Allokaatiopolitiikka:</strong> \${allocationPolicy}</p>
                    <p><strong class="text-emerald-400">Tietoturva & Kovennus:</strong> \${securityPractice}</p>
                </div>
            </div>
        \`;
    }

    function enrichHtml(topicKey, originalHtml, details, cidr) {
        const meta = TOPIC_ENRICHMENTS[topicKey] || TOPIC_ENRICHMENTS.ip_basics;
        const effCidr = (details && details.cidr) ? details.cidr : (cidr || meta.cidr || 24);
        const effIp = (details && details.network) ? details.network : meta.defaultIp;
        const effMask = (details && details.mask) ? details.mask : meta.defaultMask;
        const effNet = (details && details.network) ? details.network : meta.defaultNet;

        const fullOppiBlock = \`
            <!-- FULL OPPI: SENIOR IT STUDIO NETENG SYVENNYSOSIO -->
            <div class="mt-4 pt-4 border-t border-slate-700/80 space-y-3.5">
                <div class="flex items-center justify-between">
                    <h5 class="text-xs font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                        <span>🎓</span> Senior IT Studio – Full Oppi Syventävä Teoria
                    </h5>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-700/40">Verified Pro Content</span>
                </div>
                \${renderBinaryAndBlock(effIp, effMask, effNet, effCidr)}
                \${renderMagicNumberBlock(effCidr, meta.magicNumber, meta.octetIndex)}
                \${renderEnterpriseStandardBlock(meta.enterprisePolicy, meta.securityPractice)}
                \${renderTroubleshootingBlock(meta.cliCommands, meta.commonFault)}
            </div>
        \`;

        return originalHtml + fullOppiBlock;
    }

    // Kääritään kaikki aiheet TEACHING_CONTENT-oliossa
    if (typeof TEACHING_CONTENT !== 'undefined') {
        Object.keys(TEACHING_CONTENT).forEach(topicKey => {
            const originalFn = TEACHING_CONTENT[topicKey];
            if (typeof originalFn === 'function') {
                TEACHING_CONTENT[topicKey] = function(details, cidr) {
                    const originalOutput = originalFn(details, cidr);
                    return enrichHtml(topicKey, originalOutput, details, cidr);
                };
            }
        });
        console.log('[FULL OPPI] Kaikki 30 opetusmoduulia rikastettu Full Oppi -injektiolla!');
    }
})();
`;
}

function applyFullOppiToTeachingFile() {
    const teachingFilePath = path.join(__dirname, '..', 'js', 'teaching.js');
    console.log('[BUILD] Luetaan tiedosto:', teachingFilePath);
    let content = fs.readFileSync(teachingFilePath, 'utf8');

    // Tarkistetaan onko enricher jo lisätty
    const marker = '// --- FULL OPPI ENRICHER MARKER ---';
    if (content.includes(marker)) {
        console.log('[BUILD] Löydettiin aiempi Full Oppi -merkintä, korvataan päivitetyllä versiolla...');
        const parts = content.split(marker);
        content = parts[0];
    }

    const enricherCode = generateRuntimeEnricherCode();
    const finalContent = content.trimEnd() + '\n\n' + marker + '\n' + enricherCode;

    fs.writeFileSync(teachingFilePath, finalContent, 'utf8');
    console.log('[BUILD] js/teaching.js päivitetty onnistuneesti! Tiedostokoko nyt:', finalContent.length, 'tavua');
}

if (require.main === module) {
    applyFullOppiToTeachingFile();
}

module.exports = { applyFullOppiToTeachingFile, TOPIC_ENRICHMENTS };
