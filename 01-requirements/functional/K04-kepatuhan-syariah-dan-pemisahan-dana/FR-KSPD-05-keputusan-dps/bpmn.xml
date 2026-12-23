This XML file does not appear to have any style information associated with it. The document tree is shown below.
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_FR_K4_005" targetNamespace="http://bmtz.example/bpmn" exporter="BMTZ K4" exporterVersion="1.0">
<bpmn:collaboration id="Collaboration_FR_K4_005">
<bpmn:participant id="Participant_DPS" name="FR-K4-005 | US-DPS-001 Mencatat keputusan DPS" processRef="Process_DPS_Catat"/>
<bpmn:participant id="Participant_Audit" name="FR-K4-005 | US-DPS-002 Menelusuri versi keputusan" processRef="Process_DPS_Telusur"/>
</bpmn:collaboration>
<bpmn:process id="Process_DPS_Catat" isExecutable="false">
<bpmn:laneSet id="LaneSet_Process_DPS_Catat">
<bpmn:lane id="Lane_DPS" name="Perwakilan DPS">
<bpmn:flowNodeRef>S_A</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A1</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A3</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A5</bpmn:flowNodeRef>
</bpmn:lane>
<bpmn:lane id="Lane_Sistem_A" name="Sistem BMTZ K4">
<bpmn:flowNodeRef>T_A2</bpmn:flowNodeRef>
<bpmn:flowNodeRef>G_A1</bpmn:flowNodeRef>
<bpmn:flowNodeRef>E_A1</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A4</bpmn:flowNodeRef>
<bpmn:flowNodeRef>G_A2</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A6</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_A7</bpmn:flowNodeRef>
<bpmn:flowNodeRef>E_A2</bpmn:flowNodeRef>
</bpmn:lane>
</bpmn:laneSet>
<bpmn:startEvent id="S_A" name="Perwakilan DPS membuka modul Keputusan DPS">
<bpmn:outgoing>F_A1</bpmn:outgoing>
</bpmn:startEvent>
<bpmn:userTask id="T_A1" name="Pilih tambah keputusan atau versi baru">
<bpmn:incoming>F_A1</bpmn:incoming>
<bpmn:outgoing>F_A2</bpmn:outgoing>
</bpmn:userTask>
<bpmn:serviceTask id="T_A2" name="Periksa kewenangan (RBAC dan mandat DPS)">
<bpmn:incoming>F_A2</bpmn:incoming>
<bpmn:outgoing>F_A3</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:exclusiveGateway id="G_A1" name="Berwenang?">
<bpmn:incoming>F_A3</bpmn:incoming>
<bpmn:outgoing>F_A4</bpmn:outgoing>
<bpmn:outgoing>F_A5</bpmn:outgoing>
</bpmn:exclusiveGateway>
<bpmn:endEvent id="E_A1" name="Akses ditolak dan dicatat audit">
<bpmn:incoming>F_A4</bpmn:incoming>
</bpmn:endEvent>
<bpmn:userTask id="T_A3" name="Isi nomor, versi, tanggal, ruang lingkup, isi ketentuan, dokumen">
<bpmn:incoming>F_A5</bpmn:incoming>
<bpmn:incoming>F_A8</bpmn:incoming>
<bpmn:outgoing>F_A6</bpmn:outgoing>
</bpmn:userTask>
<bpmn:serviceTask id="T_A4" name="Validasi data (DPS-01, tanggal, ruang lingkup)">
<bpmn:incoming>F_A6</bpmn:incoming>
<bpmn:outgoing>F_A7</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:exclusiveGateway id="G_A2" name="Data valid?">
<bpmn:incoming>F_A7</bpmn:incoming>
<bpmn:outgoing>F_A8</bpmn:outgoing>
<bpmn:outgoing>F_A9</bpmn:outgoing>
</bpmn:exclusiveGateway>
<bpmn:userTask id="T_A5" name="Simpan Draft atau Tetapkan keputusan">
<bpmn:incoming>F_A9</bpmn:incoming>
<bpmn:outgoing>F_A10</bpmn:outgoing>
</bpmn:userTask>
<bpmn:serviceTask id="T_A6" name="Simpan versi baru (versi lama tetap ada), catat audit trail">
<bpmn:incoming>F_A10</bpmn:incoming>
<bpmn:outgoing>F_A11</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:serviceTask id="T_A7" name="Berlakukan status Berlaku pada tanggal mulai berlaku">
<bpmn:incoming>F_A11</bpmn:incoming>
<bpmn:outgoing>F_A12</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:endEvent id="E_A2" name="Keputusan tercatat">
<bpmn:incoming>F_A12</bpmn:incoming>
</bpmn:endEvent>
<bpmn:sequenceFlow id="F_A1" sourceRef="S_A" targetRef="T_A1"/>
<bpmn:sequenceFlow id="F_A2" sourceRef="T_A1" targetRef="T_A2"/>
<bpmn:sequenceFlow id="F_A3" sourceRef="T_A2" targetRef="G_A1"/>
<bpmn:sequenceFlow id="F_A4" name="Tidak" sourceRef="G_A1" targetRef="E_A1"/>
<bpmn:sequenceFlow id="F_A5" name="Ya" sourceRef="G_A1" targetRef="T_A3"/>
<bpmn:sequenceFlow id="F_A6" sourceRef="T_A3" targetRef="T_A4"/>
<bpmn:sequenceFlow id="F_A7" sourceRef="T_A4" targetRef="G_A2"/>
<bpmn:sequenceFlow id="F_A8" name="Tidak" sourceRef="G_A2" targetRef="T_A3"/>
<bpmn:sequenceFlow id="F_A9" name="Ya" sourceRef="G_A2" targetRef="T_A5"/>
<bpmn:sequenceFlow id="F_A10" sourceRef="T_A5" targetRef="T_A6"/>
<bpmn:sequenceFlow id="F_A11" sourceRef="T_A6" targetRef="T_A7"/>
<bpmn:sequenceFlow id="F_A12" sourceRef="T_A7" targetRef="E_A2"/>
</bpmn:process>
<bpmn:process id="Process_DPS_Telusur" isExecutable="false">
<bpmn:laneSet id="LaneSet_Process_DPS_Telusur">
<bpmn:lane id="Lane_Auditor" name="Auditor">
<bpmn:flowNodeRef>S_B</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_B1</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_B4</bpmn:flowNodeRef>
<bpmn:flowNodeRef>E_B2</bpmn:flowNodeRef>
</bpmn:lane>
<bpmn:lane id="Lane_Sistem_B" name="Sistem BMTZ K4">
<bpmn:flowNodeRef>T_B2</bpmn:flowNodeRef>
<bpmn:flowNodeRef>G_B1</bpmn:flowNodeRef>
<bpmn:flowNodeRef>T_B3</bpmn:flowNodeRef>
<bpmn:flowNodeRef>E_B1</bpmn:flowNodeRef>
</bpmn:lane>
</bpmn:laneSet>
<bpmn:startEvent id="S_B" name="Auditor membuka riwayat keputusan DPS">
<bpmn:outgoing>F_B1</bpmn:outgoing>
</bpmn:startEvent>
<bpmn:userTask id="T_B1" name="Pilih keputusan atau tanggal transaksi">
<bpmn:incoming>F_B1</bpmn:incoming>
<bpmn:outgoing>F_B2</bpmn:outgoing>
</bpmn:userTask>
<bpmn:serviceTask id="T_B2" name="Periksa hak baca (RBAC)">
<bpmn:incoming>F_B2</bpmn:incoming>
<bpmn:outgoing>F_B3</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:exclusiveGateway id="G_B1" name="Berhak?">
<bpmn:incoming>F_B3</bpmn:incoming>
<bpmn:outgoing>F_B4</bpmn:outgoing>
<bpmn:outgoing>F_B5</bpmn:outgoing>
</bpmn:exclusiveGateway>
<bpmn:serviceTask id="T_B3" name="Tampilkan versi aktif dan versi terdahulu beserta periode berlaku">
<bpmn:incoming>F_B4</bpmn:incoming>
<bpmn:outgoing>F_B6</bpmn:outgoing>
</bpmn:serviceTask>
<bpmn:endEvent id="E_B1" name="Akses ditolak dan dicatat">
<bpmn:incoming>F_B5</bpmn:incoming>
</bpmn:endEvent>
<bpmn:userTask id="T_B4" name="Tinjau dasar syariah transaksi">
<bpmn:incoming>F_B6</bpmn:incoming>
<bpmn:outgoing>F_B7</bpmn:outgoing>
</bpmn:userTask>
<bpmn:endEvent id="E_B2" name="Penelusuran selesai">
<bpmn:incoming>F_B7</bpmn:incoming>
</bpmn:endEvent>
<bpmn:sequenceFlow id="F_B1" sourceRef="S_B" targetRef="T_B1"/>
<bpmn:sequenceFlow id="F_B2" sourceRef="T_B1" targetRef="T_B2"/>
<bpmn:sequenceFlow id="F_B3" sourceRef="T_B2" targetRef="G_B1"/>
<bpmn:sequenceFlow id="F_B4" name="Ya" sourceRef="G_B1" targetRef="T_B3"/>
<bpmn:sequenceFlow id="F_B5" name="Tidak" sourceRef="G_B1" targetRef="E_B1"/>
<bpmn:sequenceFlow id="F_B6" sourceRef="T_B3" targetRef="T_B4"/>
<bpmn:sequenceFlow id="F_B7" sourceRef="T_B4" targetRef="E_B2"/>
</bpmn:process>
<bpmndi:BPMNDiagram id="Diagram_1">
<bpmndi:BPMNPlane id="Plane_1" bpmnElement="Collaboration_FR_K4_005">
<bpmndi:BPMNShape id="Participant_DPS_di" bpmnElement="Participant_DPS" isHorizontal="true">
<dc:Bounds x="0" y="0" width="2090" height="300"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="Lane_DPS_di" bpmnElement="Lane_DPS" isHorizontal="true">
<dc:Bounds x="30" y="0" width="2060" height="150"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="Lane_Sistem_A_di" bpmnElement="Lane_Sistem_A" isHorizontal="true">
<dc:Bounds x="30" y="150" width="2060" height="150"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="S_A_di" bpmnElement="S_A">
<dc:Bounds x="102" y="57" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="65" y="97" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A1_di" bpmnElement="T_A1">
<dc:Bounds x="240" y="29" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A2_di" bpmnElement="T_A2">
<dc:Bounds x="430" y="179" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="G_A1_di" bpmnElement="G_A1" isMarkerVisible="true">
<dc:Bounds x="665" y="200" width="50" height="50"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="645" y="255" width="90" height="27"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="E_A1_di" bpmnElement="E_A1">
<dc:Bounds x="862" y="207" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="825" y="247" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A3_di" bpmnElement="T_A3">
<dc:Bounds x="810" y="29" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A4_di" bpmnElement="T_A4">
<dc:Bounds x="1000" y="179" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="G_A2_di" bpmnElement="G_A2" isMarkerVisible="true">
<dc:Bounds x="1235" y="200" width="50" height="50"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="1215" y="255" width="90" height="27"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A5_di" bpmnElement="T_A5">
<dc:Bounds x="1380" y="29" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A6_di" bpmnElement="T_A6">
<dc:Bounds x="1570" y="179" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_A7_di" bpmnElement="T_A7">
<dc:Bounds x="1760" y="179" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="E_A2_di" bpmnElement="E_A2">
<dc:Bounds x="2002" y="207" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="1965" y="247" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNEdge id="F_A1_di" bpmnElement="F_A1">
<di:waypoint x="138" y="75"/>
<di:waypoint x="240" y="75"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A2_di" bpmnElement="F_A2">
<di:waypoint x="380" y="75"/>
<di:waypoint x="500" y="75"/>
<di:waypoint x="500" y="179"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A3_di" bpmnElement="F_A3">
<di:waypoint x="570" y="225"/>
<di:waypoint x="665" y="225"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A4_di" bpmnElement="F_A4">
<di:waypoint x="715" y="225"/>
<di:waypoint x="862" y="225"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="792.5" y="207" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A5_di" bpmnElement="F_A5">
<di:waypoint x="690" y="200"/>
<di:waypoint x="690" y="75"/>
<di:waypoint x="810" y="75"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="694" y="119.5" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A6_di" bpmnElement="F_A6">
<di:waypoint x="950" y="75"/>
<di:waypoint x="1070" y="75"/>
<di:waypoint x="1070" y="179"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A7_di" bpmnElement="F_A7">
<di:waypoint x="1140" y="225"/>
<di:waypoint x="1235" y="225"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A8_di" bpmnElement="F_A8">
<di:waypoint x="1260" y="200"/>
<di:waypoint x="1260" y="15"/>
<di:waypoint x="880" y="15"/>
<di:waypoint x="880" y="29"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="1264" y="89.5" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A9_di" bpmnElement="F_A9">
<di:waypoint x="1285" y="225"/>
<di:waypoint x="1450" y="225"/>
<di:waypoint x="1450" y="121"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="1371.5" y="207" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A10_di" bpmnElement="F_A10">
<di:waypoint x="1520" y="75"/>
<di:waypoint x="1640" y="75"/>
<di:waypoint x="1640" y="179"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A11_di" bpmnElement="F_A11">
<di:waypoint x="1710" y="225"/>
<di:waypoint x="1760" y="225"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_A12_di" bpmnElement="F_A12">
<di:waypoint x="1900" y="225"/>
<di:waypoint x="2002" y="225"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNShape id="Participant_Audit_di" bpmnElement="Participant_Audit" isHorizontal="true">
<dc:Bounds x="0" y="330" width="1710" height="360"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="Lane_Auditor_di" bpmnElement="Lane_Auditor" isHorizontal="true">
<dc:Bounds x="30" y="330" width="1680" height="150"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="Lane_Sistem_B_di" bpmnElement="Lane_Sistem_B" isHorizontal="true">
<dc:Bounds x="30" y="480" width="1680" height="210"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="S_B_di" bpmnElement="S_B">
<dc:Bounds x="102" y="387" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="65" y="427" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_B1_di" bpmnElement="T_B1">
<dc:Bounds x="240" y="359" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_B2_di" bpmnElement="T_B2">
<dc:Bounds x="430" y="499" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="G_B1_di" bpmnElement="G_B1" isMarkerVisible="true">
<dc:Bounds x="665" y="520" width="50" height="50"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="645" y="488" width="90" height="27"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_B3_di" bpmnElement="T_B3">
<dc:Bounds x="810" y="499" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="E_B1_di" bpmnElement="E_B1">
<dc:Bounds x="862" y="612" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="825" y="652" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="T_B4_di" bpmnElement="T_B4">
<dc:Bounds x="1190" y="359" width="140" height="92"/>
</bpmndi:BPMNShape>
<bpmndi:BPMNShape id="E_B2_di" bpmnElement="E_B2">
<dc:Bounds x="1432" y="387" width="36" height="36"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="1395" y="427" width="110" height="40"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNShape>
<bpmndi:BPMNEdge id="F_B1_di" bpmnElement="F_B1">
<di:waypoint x="138" y="405"/>
<di:waypoint x="240" y="405"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B2_di" bpmnElement="F_B2">
<di:waypoint x="380" y="405"/>
<di:waypoint x="500" y="405"/>
<di:waypoint x="500" y="499"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B3_di" bpmnElement="F_B3">
<di:waypoint x="570" y="545"/>
<di:waypoint x="665" y="545"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B4_di" bpmnElement="F_B4">
<di:waypoint x="715" y="545"/>
<di:waypoint x="810" y="545"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="766.5" y="527" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B5_di" bpmnElement="F_B5">
<di:waypoint x="690" y="570"/>
<di:waypoint x="690" y="630"/>
<di:waypoint x="862" y="630"/>
<bpmndi:BPMNLabel>
<dc:Bounds x="694" y="582" width="60" height="14"/>
</bpmndi:BPMNLabel>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B6_di" bpmnElement="F_B6">
<di:waypoint x="950" y="545"/>
<di:waypoint x="1260" y="545"/>
<di:waypoint x="1260" y="451"/>
</bpmndi:BPMNEdge>
<bpmndi:BPMNEdge id="F_B7_di" bpmnElement="F_B7">
<di:waypoint x="1330" y="405"/>
<di:waypoint x="1432" y="405"/>
</bpmndi:BPMNEdge>
</bpmndi:BPMNPlane>
</bpmndi:BPMNDiagram>
</bpmn:definitions>