// Renewable chronicles with calendar cooldowns and persistent consequences.
const {domains}=require('./long-lives');
const {apply:applyEpochIntro}=require('./epoch-intros');
const epic=['dragon','high_demon','vampire'];
const voices={dragon:['long uy','các vương quốc cống nạp','một thế hệ Dũng Giả mới'],high_demon:['chân danh','các vương hầu Vực Thẳm','đạo quân được thần linh phái xuống'],vampire:['huyết khế','những dòng họ phụng sự','giáo đoàn săn huyết tộc']};
const generationScenes = {
 dwarf: {
  heirs: ['Một thợ học việc mang tới chiếc búa bị sứt cạnh của người từng cùng bạn dựng lò. Nó muốn giữ vết sứt làm dấu, nhưng chưa biết cách tôi lại thép cho khỏi nứt.', 'Người thừa kế của một lò bỏ trống mang chìa sắt xuống mỏ. Họ xin bạn dạy cách mở lò lại khi chẳng còn ai trong nhà từng nghe tiếng nó cháy.'],
  kingdom: ['Dãy Răng Cưa treo thêm một lá cờ trên cửa hầm. Người thu thuế mới hỏi vì sao sổ cũ cho những nhà nằm ngoài cờ vào tránh bão.', 'Hai chủ mỏ mới cùng lấy tên một triều đại đã mất. Họ tới gặp bạn vì chỉ còn bạn nhớ tên ai từng đào ranh đầu tiên.'],
  craft: ['Đứa nhỏ nhất trong ca đưa bạn một viên đá gõ lên nghe rỗng. Nó muốn đục đường thoát nước chệch khỏi bản vẽ cũ để giữ dãy nhà bên dưới.', 'Người đứng máy nghe thấy nhịp thiếu giữa hai tiếng nện. Họ xin mở phần bản vẽ đã cất nhiều đời để thử một thanh đỡ khác.'],
  memory: ['Cửa lò đã được dỡ. Trên nền cũ vẫn còn một vết tròn do người hạ búa đứng một chỗ suốt nhiều năm. Thợ mới hỏi có nên giữ viên gạch ấy khi lát lại nền.', 'Người bên mỏ tìm thấy dấu ngón tay in trên giá khuôn. Họ hỏi vì sao dấu ấy được để nguyên khi tên người đúc đã mất khỏi sổ.'],
 },
 elf: {
  heirs: ['Một người trẻ mang về cuộn chỉ buộc quanh cây từng đánh dấu lối vào Đại Ngàn. Cây lớn đến mức nuốt mất nút cũ, còn người trẻ muốn biết lối ấy từng mở cho ai.', 'Người học của một người bạn đã khuất đến bên hồ với một hộp giống. Trên nắp ghi hai tên cây và một mùa gieo không còn hợp với mưa.'],
  kingdom: ['Một người đưa thư gọi bìa rừng bằng tên thành mới. Họ mang bản đồ có đường đi thẳng qua chỗ các đoàn cũ vẫn dừng nghe nước.', 'Tấm bảng cấm của một vương quốc đã mất nằm sau hàng dương xỉ. Đời mới dựng làng cạnh đó và muốn biết tên thật của dòng nước trên bảng.'],
  craft: ['Trên tán hạ của Yggdrasil, người giữ giống dùng cách bạn từng dạy để ghép một cành không hợp mùa. Họ xin bạn chờ đến khi chồi ra rồi hãy phán.', 'Một máng nước từng nuôi vườn dược giờ dẫn tới bãi đất khô. Người chăm mới đo đường mưa bằng tay rồi đem kết quả tới xin sửa bản vẽ.'],
  memory: ['Một người đi qua dừng đúng chỗ bạn từng nghe hát bên hồ. Họ chỉ biết nửa đầu bài. Cuộn vỏ cây bạn mang theo có ghi nửa còn lại.', 'Người gác cây đến hỏi vì sao có một chỗ luôn để trống quanh gốc. Tấm bia nhỏ đã mòn đến mức chỉ còn đọc được một chữ.'],
 },
 demon: {
  heirs: ['Một người học việc mang nửa vòng ấn từng thuộc về ân sư của họ. Nửa còn lại đã vào tay phòng khế ước. Họ xin bạn nói vòng ấn vốn dùng để giữ người hay để mở cửa.', 'Hậu duệ của người giữ lửa tới Vực Thẳm với một que tro. Họ còn thuộc lời khấn nhưng chưa từng thấy nguồn lửa mà lời ấy gọi.'],
  kingdom: ['Ma Giới đổi chủ, và sứ giả đem tới lệnh đọc lời thề bằng tên mới. Trên mép giấy còn một dòng chỉ ai đã giữ cửa trước khi có ngai.', 'Biểu tượng từng cấm người rời một tầng Vực Thẳm giờ nằm trên tiền mới. Người đổi tiền hỏi vì sao có kẻ vẫn cất đồng ấy dưới đáy túi.'],
  craft: ['Người thợ mang bản ấn đã dùng ba đời tới với một vệt mực loang. Vệt ấy cho biết ấn có thể mở ở cả hai phía, điều bản chép của họ không ghi.', 'Một phòng khế ước tháo dấu cũ để thay cửa. Người học hỏi có thể giữ nét giúp người đã trả xong món nợ tự mở cửa đi ra.'],
  memory: ['Ở một ngách đã đổi chủ, người trẻ tìm thấy tên viết mặt trong khung cửa. Họ hỏi bạn có biết vì sao người khắc tên muốn người đi ra nhìn thấy nó.', 'Chiếc đèn cuối cùng ở lối cũ vẫn cháy, dù chẳng ai nhớ ngày nó được thắp. Người coi đèn mang bấc cũ tới cùng một câu hỏi về người đầu tiên giữ nó.'],
 },
};
const plots={
 dominion:[
  ['successor','Người mang lời thề mới','Một người thừa kế chưa từng gặp bạn đứng trước cửa lãnh địa. Lời thề của tổ tiên họ vẫn còn, nhưng dân chúng đang đói và kho cống nạp đã rỗng.','Giảm cống nạp, giữ lời thề bằng sự bảo hộ','Đòi giao ước được thực hiện bằng ma tinh','Các thế hệ sau ghi nhớ sự bảo hộ của bạn thay vì chỉ nhớ nỗi sợ.',{domain:2,legacy:2},'Sức ép khiến người kế thừa che giấu một cuộc nổi loạn.',{domain:1,ruin:2}],
  ['frontier','Biên giới đã đổi tên','Tấm bia ranh giới cũ nằm giữa lãnh thổ vừa đổi chủ. Cả hai phía đều nhận mình là người thừa kế hợp pháp của giao ước với bạn.','Định lại ranh giới và bảo hộ cả hai phía','Buộc hai thế lực quy phục một ý chí','Một ranh giới được thừa nhận giúp lãnh địa tránh cuộc chiến vô tận.',{domain:3,legacy:1},'Quyền lực mở rộng nhưng hận thù được truyền sang đời sau.',{domain:4,ruin:2}],
  ['famine','Mùa cống nạp thất bát','Sứ giả mang tới một hòm trống và những hạt giống cháy đen. Nếu ép cống nạp, một vùng đất có thể chết trước khi bạn thức dậy lần nữa.','Dùng kho tích trữ cứu lãnh địa','Chuyển món nợ thành lời thề lâu dài','Kho báu vơi đi, nhưng lãnh địa sống sót và giữ lòng tin.',{domain:2,legacy:3},'Một lời thề mới được khắc xuống cùng sự cay đắng.',{domain:3,ruin:1}],
  ['vault','Bảo vật của triều đại đã mất','Người canh kho cuối cùng xin giao lại bảo vật trước khi dòng họ tuyệt tự. Thứ họ giữ không chỉ là vàng mà còn là chứng cứ về một lời phản bội cổ xưa.','Giữ bảo vật và công bố lịch sử','Niêm phong bí mật để đổi lấy quyền chi phối','Bảo vật trở thành ký ức chung thay vì công cụ đe dọa.',{legacy:3,insight:1},'Bạn nắm bí mật, còn lời đồn về nó tiếp tục lớn lên.',{domain:3,legacy:-1}]
 ],
 cataclysm:[
  ['champion','Ngọn cờ của thế hệ Dũng Giả','Một người mang thanh kiếm từng xuất hiện trong ký ức bạn bước qua ranh giới. Họ không phải kẻ năm xưa, mà là người kế tục lý tưởng thảo phạt.','Chặn người thách đấu ở ngoài khu dân cư','Phá hủy biểu tượng dẫn dắt đạo quân','Cuộc đối đầu kết thúc mà người dân không phải trả giá thay cho tham vọng của hai phía.',{domain:2,legacy:2},'Biểu tượng sụp đổ, nhưng một mối thù mới được sinh ra.',{ruin:3,domain:2}],
  ['crusade','Đạo quân qua đèo','Những lá cờ mới tràn qua con đèo cổ. Bạn nhận ra chiến thuật từng thấy ở một đế chế đã biến mất, chỉ có những người cầm giáo là khác.','Đánh gãy đường tiếp tế, mở lối cho người rút lui','Trút quyền năng lên trung tâm đạo quân','Chiến dịch dừng lại trước khi nuốt chửng cả vùng đất.',{domain:3,insight:1},'Chiến thắng được ghi bằng những dấu tích khó xóa trên đại lục.',{ruin:4,domain:2}],
  ['awakening','Tiếng chuông đánh thức','Tiếng chuông báo nạn vọng tới nơi bạn ẩn mình. Một thành trì đang phá phong ấn cũ, tin rằng chủ nhân của nó chỉ còn là chuyện kể.','Đến buộc họ dừng nghi thức','Đập vỡ thành trì để chặn nguồn tai họa','Phong ấn được giữ lại, và thế hệ mới hiểu vì sao lời cảnh báo tồn tại.',{legacy:2,insight:2},'Nguồn tai họa bị nghiền nát cùng một phần thành trì.',{ruin:3,domain:2}],
  ['godfeud','Dấu chân của một Cổ Thần','Một vết nứt quyền năng mở trên đường chân trời. Nếu để mặc, chiến tranh giữa các thực thể cổ sẽ biến những vương quốc dưới chân bạn thành chiến trường.','Dựng giới hạn ngăn chiến tranh lan xuống','Thách thức ý chí phía sau vết nứt','Một giới hạn mong manh được dựng nên giữa quyền năng và sinh linh.',{insight:3,legacy:2},'Bạn giành chỗ đứng giữa các thực thể cổ, đổi lại một vùng đất bị xé rách.',{ruin:4,domain:3}]
 ],
 genesis:[
  ['core','Tiếng gọi từ lõi ma lực','Một nhịp đập lạ lan trong nền đá. Nguồn ma lực này có thể nâng quyền năng của bạn, nhưng cũng đang nuôi sống những vùng đất chưa từng biết tên bạn.','Hòa nhịp với lõi mà không rút cạn nó','Hấp thụ một phần lõi để phá giới hạn','Bạn hiểu thêm cấu trúc của ma lực và giữ được nguồn sống bên trên.',{insight:3,legacy:1},'Quyền năng tăng lên, còn dòng ma lực để lại một khoảng trống.',{insight:4,ruin:2}],
  ['archive','Lời chứng cuối cùng','Một bia ký được đào lên mang nét chữ bạn từng biết. Bản ghi chính thức của thời hiện tại lại kể một câu chuyện hoàn toàn khác.','Khôi phục ký ức và cho người đời tự phán xét','Giữ độc quyền bí thuật trong bia ký','Một sự thật trở lại với những người đã quên nguồn gốc của mình.',{insight:2,legacy:3},'Bí thuật được bảo toàn, nhưng quyền được biết lịch sử thuộc về riêng bạn.',{insight:3,domain:1}],
  ['astral','Triều ma lực ngoài dự tính','Bầu trời xuất hiện những đường sáng sai vị trí. Một pháp tắc cũ đang yếu đi, đe dọa phá vỡ sự cân bằng giữa các miền đất.','Gia cố các điểm neo còn giữ được','Ép pháp tắc mới thay thế cấu trúc cũ','Những điểm neo ổn định, cho thế giới thêm thời gian thích nghi.',{insight:3,legacy:2},'Pháp tắc mới đứng vững, nhưng để lại những miền đất phải tái sinh.',{insight:4,ruin:3}],
  ['seed','Hạt giống của một thời đại','Bạn có đủ hiểu biết để gieo một nguồn quyền năng mới. Ai kiểm soát nó sẽ có thể định hình những thế hệ chưa chào đời.','Trao quyền gìn giữ cho nhiều người kế thừa','Neo nguồn quyền năng vào ý chí của mình','Một di sản mới có thể tồn tại mà không phụ thuộc duy nhất vào bạn.',{legacy:4,insight:1},'Thời đại mới có một điểm tựa, cùng một chủ nhân không ai có thể quên.',{domain:4,insight:2}]
 ]
};
function install(data){
 for(const race of epic){
  const voice=voices[race],domain=domains[race];
  for(const [path,entries]of Object.entries(plots))for(const [key,title,text,safe,bold,good,gain,costly,forced]of entries){
   const jobs=data.jobs.filter(j=>j.races?.includes(race)&&j.epochPath===path).map(j=>j.id);if(!jobs.length)continue;
   const stat=path==='cataclysm'?'STR':'INT',target=path==='genesis'?9:8;
   const id = `epoch_${race}_${key}`;
   const hasSequel = key === 'famine' || key === 'frontier';
   const event = {id,races:[race],_file:'epochs',pack:true,epoch:true,once:false,uniqueVariants:true,cooldownYears:300,weight:22,stages:['child','teen','adult','middle','elder','ancient'],require:{free:true,any:[{job:jobs},{job:'none'}]},text:`${title}. ${text} Tại ${domain.place}, ${voice[0]} của bạn vẫn ảnh hưởng đến ${voice[1]}.`,variants:[`${title}. ${text} Người trước mặt chỉ biết bạn qua di huấn tổ tiên.`,`${title}. ${text} Những con đường cũ đã đổi chủ, còn lời ước với bạn chưa được tháo bỏ.`,`${title}. ${text} Tin về ${voice[2]} khiến mọi lời hứa hôm nay mang thêm sức nặng.`],choices:[
    {label:safe,check:{stat,target},success:{text:good,effects:{fame:5,wealth:path==='dominion'&&key!=='famine'?15:-5,jobXp:2,epochChange:gain}},fail:{text:'Bạn giữ được ý định ban đầu nhưng phải trả giá bằng quyền năng và ảnh hưởng để ngăn cục diện tan vỡ.',effects:{health:-18,wealth:-8,epochChange:{domain:-1,insight:1}}}},
    {label:bold,risk:'lethal',check:{stat,target:target+2},success:{text:costly,effects:{fame:8,wealth:path==='dominion'?20:5,jobXp:3,epochChange:forced}},fail:{text:'Quyền năng phản chấn. Bạn rút về với thương tích và một lời thề bị đối phương bẻ gãy.',effects:{health:-35,joy:-8,epochChange:{domain:-2,ruin:2}}}},
    {label:'Đặt giới hạn, để thế hệ hiện tại tự quyết',text:'Bạn giữ một lời cảnh báo và rút khỏi cuộc tranh chấp. Kết quả thuộc về những người đang sống trong thời đại này.',effects:{joy:3,epochChange:{legacy:1,domain:-1}}}
   ]};
   if (hasSequel) {
    const closed = id + '_decided';
    event.require.notFlags = [closed];
    const [aid, impose, delegate] = event.choices;
    const moments = key === 'famine'
      ? {aid:'Mở kho cứu đói',impose:'Khắc lời thề mới để đổi lấy lương',delegate:'Để các nhà tự định cách qua mùa đói',failed:'Trở về từ cuộc cứu đói bất thành'}
      : {aid:'Đặt mốc chung cho cả hai phía',impose:'Buộc cả hai phía nhận cùng một mốc',delegate:'Để người ven ranh tự đặt mốc',failed:'Rút về khỏi cuộc tranh ranh giới'};
    for (const [outcome, branch] of [
      [aid.success, 'aid'], [aid.fail, 'failed'], [impose.success, 'impose'],
      [impose.fail, 'failed'], [delegate, 'delegate'],
    ]) {
     outcome.effects.flags = [closed, id + '_' + branch];
     outcome.moment = moments[branch];
    }
   }
   applyEpochIntro(event);
   data.events.push(event);
  }
 }
 data.events.push({id:'epoch_dragon_mating_egg',races:['dragon'],_file:'epochs',pack:true,epoch:true,once:false,cooldownYears:600,weight:15,stages:['teen','adult','middle'],require:{free:true},text:'Một Rồng cùng huyết mạch muốn cùng bạn gìn giữ một quả trứng tại long mạch. Quả trứng sẽ cần hai trăm năm được nuôi bằng long lực để phá vỏ.',choices:[{label:'Lập long ước và cùng nuôi trứng',text:'Hai luồng long lực khắc một giao ước quanh quả trứng. Một sinh linh đang ngủ trong vỏ, chờ đến ngày đủ sức phá ra.',effects:{child:true,health:-10,joy:10}},{label:'Giữ lại lời hẹn cho một thời đại khác',text:'Bạn rời long mạch, chưa đặt một sinh linh mới vào cục diện đang biến động.'}]});
 data.events.push({id:'epoch_high_demon_emanation',races:['high_demon'],_file:'epochs',pack:true,epoch:true,once:false,cooldownYears:800,weight:15,stages:['adult','middle','elder'],require:{free:true},text:'Một phần chân danh đã đủ ổn định để tách thành phân thân. Nó sẽ có ý chí và tuổi thọ của riêng mình; tạo ra nó cũng khiến hồn lực của bạn hao hụt.',choices:[{label:'Tách hồn lực tạo phân thân kế thừa',text:'Một ý chí mới thức tỉnh trong ấn linh hồn. Bạn trao cho nó một phần ký ức cùng quyền tự quyết lấy con đường tồn tại.',effects:{child:true,health:-15,epochChange:{legacy:3}}},{label:'Giữ chân danh nguyên vẹn',text:'Bạn khép nghi thức, giữ hồn lực để đối diện những biến động sắp đến.',effects:{INT:1}}]});
 for(const race of ['dwarf','demon','elf'])for(const [key,title,text]of [
  ['heirs','Người tiếp nhận lời hứa','Một người trẻ mang tới tín vật từng nằm trong tay người bạn đã gặp. Người giữ lời hẹn cũ đã mất, nhưng hậu duệ vẫn muốn hiểu vì sao bạn còn ở đây.'],
  ['kingdom','Một vương quốc đổi cờ','Sứ giả mới kể tên triều đại đang cai trị vùng đất bạn từng đi qua. Những điều bạn nhớ như chuyện gần đây đã thành lịch sử trong sách của họ.'],
  ['craft','Công trình qua đời người','Một công trình bạn bắt đầu nay được giao cho thế hệ tiếp theo. Họ học được kỹ thuật, nhưng chưa hiểu những giới hạn đã ngăn người trước hoàn tất nó.'],
  ['memory','Ký ức không còn nhân chứng','Bạn tìm lại một nơi quen thuộc và nhận ra không còn ai biết người từng sống ở đó. Một kỷ vật nhỏ là dấu nối cuối cùng giữa câu chuyện của bạn và hiện tại.']
 ])data.events.push({id:`generation_${race}_${key}`,races:[race],_file:'epochs',pack:true,once:false,epoch:true,uniqueVariants:true,cooldownYears:60,minAge:50,weight:20,stages:['adult','middle','elder','ancient'],require:{free:true},text:`${title}. ${text}`,variants:generationScenes[race][key],choices:[{label:'Kể lại chuyện cũ và trao một phần trách nhiệm',text:'Bạn ghi lại điều đã biết. Người đến gặp bạn cầm bản ghi về để tự thử cách của mình.',effects:{joy:5,fame:3,epochChange:{legacy:2},jobXp:1}},{label:'Hẹn họ quay lại sau khi bạn đã kiểm tra những gì còn sót',text:'Bạn đánh dấu chỗ cần kiểm tra trước tiên. Người kia trở về với một ngày hẹn mới.',effects:{joy:-4,INT:1,epochChange:{insight:2}}}]});
}
module.exports={install};
