// Keep authored Human chapters consistent with earlier choices and the current world.
function install(data) {
  const byId = new Map(data.events.map(event => [event.id, event]));
  const get = id => {
    const event = byId.get(id);
    if (!event) throw new Error('Thiếu cảnh Human ' + id);
    return event;
  };
  const add = event => data.events.push({races:['human'], pack:true, _file:'human-continuity', ...event});
  const flag = (label, text, flags, effects = {}) => ({label, text, effects:{...effects, flags:[].concat(flags)}});
  const paths = [
    ['farmer', 'farmer', 8,
      'Hai lá đơn đặt trên bàn nhà bạn. Một là đơn xin sửa mương cho những nhà còn ruộng. Tờ kia tố người thu thuế và cần một người dám đứng tên trước lãnh chúa.',
      ['Giữ đường sống cho xóm', 'Cất tờ xin khơi mương. Khi có giống, bạn sẽ đi tìm cách giữ vụ sau cùng Elwen.'],
      ['Đứng tên tố việc thu thuế', 'Bạn mang bản kê thuế đi đối chiếu, biết rằng người của lãnh chúa sẽ tìm tới.']],
    ['refugee', 'refugee', 8,
      'Có người tìm chiếc khung dệt cũ của mẹ bạn. Maela thì tới báo nước đang dâng. Bạn chỉ đủ thời gian cùng mẹ đưa một thứ ra khỏi xóm trước khi trời tối.',
      ['Để lại khung cửi và đưa người lên chỗ cao', 'Bạn mang đèn, chăn và đồ vá bạt. Chiếc khung dệt ở lại dưới mái cũ.'],
      ['Giữ chiếc khung mà người lạ đang truy tìm', 'Bạn giữ khung ở chỗ kín, quyết tìm hiểu vì sao người lạ hỏi về nó.']],
    ['mercenary', 'camp', 8,
      'Người giữ kho Sói Bạc sắp đưa một đoàn xe sang trại bên. Cùng ngày, cha bạn muốn có người kiểm tra số niêm phong trên một giao kèo Hoàng gia. Hai chuyến đi rời trại theo hai hướng.',
      ['Theo Veyra giữ kho và cấp khẩu phần', 'Bạn theo đoàn xe. Nhánh Sói Bạc giữ tuyến hậu cần còn tiếp tục đi qua các xóm.'],
      ['Ở lại lần theo dấu giao kèo giả', 'Bạn ở lại giúp cha kiểm tra giao kèo. Một người mang phù hiệu Hoàng gia đã đi qua cổng trại tối ấy.']],
  ];
  for (const [origin, everyday, minAge, text, civil, epic] of paths) {
    const originId = 'human_bg_' + origin;
    const first = `human_arc_${origin}_1`;
    const alternate = `life_${everyday}_start`;
    const civilFlag = `human_${origin}_civil`;
    const epicFlag = `human_${origin}_epic`;
    const ordinary = `life_${everyday}_`;
    const arc = data.story.human.arcs[originId];
    arc.directionRequired = true;
    for (const event of data.events) {
      if (event.id.startsWith(`human_arc_${origin}_`)) {
        event.require.notFlags = [...(event.require.notFlags || []), civilFlag];
        if (event.id === first) event.require.flags = [...(event.require.flags || []), epicFlag];
      }
      if (event.id.startsWith(ordinary)) {
        event.require.notFlags = [...(event.require.notFlags || []), epicFlag];
        event.require.notSeen = [first];
      }
    }
    add({id:`life_direction_${origin}`, lifeChapter:true, minAge, maxAge:16, weight:100,
      require:{origin:originId, free:true, notSeen:[first, alternate]}, text,
      choices:[flag(...civil, civilFlag), flag(...epic, epicFlag)]});
  }

  const harlot = get('human_arc_harlot_4');
  get('human_arc_harlot_3').text = 'Tin về dấu Valerius từng xuất hiện ở kỹ viện đã đến tai người trong dinh. Trong đêm mưa, một người mang lệnh bài của gia tộc tìm tới nơi bạn đang ở.';
  harlot.text = 'Gia chủ Valerius đang hấp hối. Hai người thừa kế đưa ra hai bản di chúc khác nhau. Người giữ cửa hỏi bạn muốn trình chứng cứ gì để xin gặp ông.';
  harlot.contextText = [
    {require:{flags:['harlot_2_beaten']}, text:'Miếng ngọc đã bị cướp. Trước cửa dinh Valerius, bạn mang lời chứng về huy hiệu trên miếng ngọc và đề nghị gia chủ đang hấp hối nghe câu chuyện của mẹ bạn.'},
    {require:{flags:['harlot_2_swindled']}, text:'Gã nam tước đã mua nhầm bản giả. Bạn giữ mảnh ngọc thật bọc kín, chỉ trình dấu sáp mình chép lại trước cửa dinh Valerius.'},
    {require:{flags:['harlot_2_defiant']}, text:'Bạn đem miếng ngọc vẫn giữ đến cửa dinh Valerius. Gia chủ đang hấp hối, và người giữ cửa muốn biết ai đã để lại huy hiệu trên mảnh ngọc.'},
  ];
  harlot.choices[1].label = 'Xin người giữ cửa gọi người làm chứng';
  harlot.choices[1].text = 'Người trong nhà nghe lời chứng rồi mở cửa bên. Khi bạn kể xong, gia chủ thừa nhận đã để lại huy hiệu cho mẹ bạn và niêm phong lời khai.';
  const harlotEnd = get('human_arc_harlot_5');
  harlotEnd.text = 'Sau khi gia chủ qua đời, người giữ sổ tìm tới bạn. Chứng cứ về dòng máu đã làm các bên tranh cãi. Người giữ sổ xin bạn quyết có công bố tất cả hay rời cuộc tranh chấp.';
  harlotEnd.choices = [
    {label:'Công bố lời khai và để người thừa kế ra trước hội đồng',
      check:{stat:'INT',target:7},
      success:{text:'Hội đồng nghe lời chứng rồi mời bạn đứng tên giám sát việc chia gia sản. Người nhà không còn quyền xóa tên mẹ bạn khỏi sổ.',effects:{fame:30,flags:['harlot_5_lord']}},
      fail:{text:'Hội đồng hoãn phán quyết. Bạn nhận tiền bồi thường cho lời khai bị che giấu và mang bản sao về cho những người từng biết mẹ mình.',effects:{wealth:20,flags:['harlot_5_rich']}}},
    flag('Giao chứng cứ cho người lưu trữ rồi rời dinh', 'Bạn để hồ sơ ở nơi công chúng đọc được. Những người tranh của tiếp tục kiện tụng; câu chuyện về mẹ bạn đã có người giữ.', 'harlot_5_archive',{joy:12}),
  ];
  const harlotArc = data.story.human.arcs.human_bg_harlot;
  harlotArc.endings = [
    {flags:['harlot_5_lord'],text:'Trong sổ Valerius, tên mẹ bạn nằm cạnh lời chứng đã buộc nhà ấy mở lại việc chia gia sản.'},
    ...harlotArc.endings.filter(ending => !ending.flags.includes('harlot_5_lord')),
    {flags:['harlot_5_archive'],text:'Bản sao không còn nằm trong rương riêng. Ai hỏi về mẹ bạn đều có thể đọc lời chứng.'},
  ];
  harlotEnd.moment = 'Để lại lời chứng về gia đình Valerius';

  const noble = get('human_arc_noble_bastard_2');
  noble.text = 'Vợ chính thức của lãnh chúa Aubray gửi một viên thư lại đến, yêu cầu xóa tên mẹ bạn khỏi hồ sơ thành phố. Người thư lại thú nhận trong sổ đã có một dòng viết khác tay.';
  noble.choices[0].label = 'Giữ nguyên dòng tên và mời người độc lập đối chiếu';
  noble.choices[0].check.stat = 'INT';
  noble.choices[0].success.text = 'Bạn đem sổ đối chiếu với biên nhận cũ. Viên thư lại giữ nguyên tên và gửi một bản cho người trông kho lưu trữ.';
  noble.choices[0].fail.text = 'Viên thư lại niêm sổ trước khi người đối chiếu đến. Mẹ bạn phải nộp phí xin lại bản khai, nhưng một người hàng xóm đã chép tên bà trước đó.';
  noble.choices[1].label = 'Để mẹ tự chọn cách ghi tên mình';
  noble.choices[1].text = 'Bà giữ họ cũ và đòi một bản có chữ ký của viên thư lại. Bạn cất kẹp tóc theo ý bà.';
  noble.recall = [
    {flags:['bastard_2_escaped','bastard_2_tragedy'],text:'Một dòng tên trong sổ thành phố đã cho bạn thấy quyền lực quyết định ai được ghi nhớ.'},
    {flags:['bastard_2_renounced'],text:'Bạn còn nhớ họ mà mẹ muốn được gọi bằng lời của chính bà.'},
  ];
  noble.moment = 'Đối chiếu tên mẹ trong sổ thành phố';
  const nobleThird = get('human_arc_noble_bastard_3');
  nobleThird.text = 'Người thừa kế Aubray làm mất sổ cấp lương cho đoàn cứu trợ. Những nhà ở cuối danh sách không nhận được phần, và viên giữ kho xin ai có chứng từ đứng ra đối chiếu.';
  nobleThird.choices[0].label = 'Dựng lại danh sách nhờ chứng từ của từng nhà';
  nobleThird.choices[0].check.stat = 'INT';
  nobleThird.choices[0].success.text = 'Danh sách mới đến tay viên giữ kho. Họ giao bạn việc giám sát lần cấp lương sau.';
  nobleThird.choices[0].fail.text = 'Bạn tìm được nhiều biên nhận nhưng quá trễ cho chuyến đầu. Các nhà phải chờ thêm một đoàn.';
  nobleThird.choices[1].label = 'Yêu cầu Aubray tự trả phần còn thiếu trước khi công khai sổ';
  nobleThird.choices[1].text = 'Nhà Aubray chịu nộp lương. Viên giữ kho lưu cả biên nhận và yêu cầu mang tên bạn.';
  nobleThird.recall = [];
  nobleThird.moment = 'Đưa sổ cấp lương Aubray ra đối chiếu';

  const ranger = get('human_arc_half_elf_3');
  ranger.text = 'Greatwood Rangers tìm đến vì hạt giống Yggdrasil. Họ muốn biết nó đã đi đâu và ai đã mang nó ra khỏi Đại Ngàn năm xưa.';
  ranger.contextText = [{require:{flags:['helf_2_sold']},text:'Greatwood Rangers tìm tới sau vụ bán hạt giống Yggdrasil. Bạn không còn giữ hạt. Họ xin manh mối về người mua trước khi món đồ bị chuyển đi lần nữa.'}];
  for (const choice of ranger.choices) choice.require = {...choice.require, notFlags:['helf_2_sold']};
  ranger.choices[0].fail.text = 'Một mũi tên xẹt qua vai. Bạn phải để hạt giống lại để đội tuần lâm hạ cung.';
  ranger.choices.push(
    {...flag('Dẫn họ tới người đã mua hạt giống', 'Người mua đem sổ giao dịch ra đối chiếu. Rangers nhận đường dẫn và cho bạn cơ hội học cách chăm những hạt giống không được đem bán.', 'helf_3_apprentice',{INT:1}),require:{flags:['helf_2_sold']}},
    {...flag('Nộp biên nhận và dừng lại ở đó', 'Rangers lần theo biên nhận. Họ rời đi với dấu vết của người mua, còn bạn giữ quyền tự quyết có trở lại Đại Ngàn hay không.', 'helf_3_proved'),require:{flags:['helf_2_sold']}},
  );
  ranger.recall = [
    {flags:['helf_3_proved'],text:'Đại Ngàn đã nghe lời bạn về di vật của cha, dù hai phía vẫn chọn đi những đường riêng.'},
    {flags:['helf_3_robbed'],text:'Vết sẹo trên vai nhắc bạn về lần đội tuần lâm lấy lại hạt giống.'},
    {flags:['helf_3_apprentice'],text:'Ngày đầu đội tuần lâm nhận lời giúp bạn, câu chuyện về hạt giống đã có một hướng khác.'},
  ];

  const hero = index => get('human_arc_hero_descendant_' + index);
  hero(3).contextText = [
    {require:{era:'demon_lord'},text:'Giữa thời Ma Vương Giáng Thế, triều đình nhận tin một phong ấn cũ ở biên giới sắp vỡ. Sứ giả tìm người có thể đọc Huyết Ước từng giữ phong ấn ấy.'},
    {require:{era:'peace'},text:'Thời Bình vẫn tiếp diễn. Người coi một điện biên giới thấy dấu trên phong ấn đổi màu, gửi thư kín mời bạn tới Sanctus đọc lại Huyết Ước.'},
    {require:{era:'holy_war'},text:'Giữa Chiến Tranh Tuyến Đầu, đoàn vận lương thấy điện thờ cũ mất người giữ. Triều đình mời bạn đọc lời thề trước khi đường qua đó bị cắt.'},
    {require:{era:'dark_age'},text:'Trong Kỷ Nguyên Tăm Tối, dân vùng biên tìm được ánh lửa sau cửa điện phong ấn. Sứ giả mời bạn tới Sanctus để xem lời thề nào đang giữ cánh cửa.'},
  ];
  hero(5).text = 'Vết nứt dưới điện thờ đang mở lại. Từ bên kia, thứ từng nhận Huyết Ước của cha bạn cất tiếng. Người dân còn trên đường rời vùng biên. Bạn có thể giữ cửa hoặc tìm cách đóng nó từ phía này.';
  hero(5).contextText = [{require:{era:'demon_lord'},text:'Trong thời Ma Vương Giáng Thế, một bóng của hắn tràn vào điện thờ qua khe nứt. Cửa phía làng vẫn còn mở. Bạn có thể giữ nó đủ lâu cho dân sơ tán, hoặc khép phong ấn ngay tại nền điện.'}];
  hero(5).choices[0].label = 'Giữ vết nứt đến khi người cuối cùng qua cửa';
  hero(5).choices[0].success.text = 'Đoàn người cuối đi qua. Bạn giữ chốt đến khi cánh cửa khép kín và sức lực cạn hẳn.';
  hero(5).choices[0].success.death = 'Bạn qua đời tại điện vùng biên khi giữ lối sơ tán.';
  hero(5).choices[0].fail.text = 'Chốt vỡ khi đoàn cuối còn ở trong. Người sơ tán đổi sang đường núi, còn bạn gục xuống bên nền điện.';
  hero(5).choices[0].fail.death = 'Bạn qua đời khi vết nứt làm sập nền điện.';
  hero(5).choices[1].label = 'Đọc lại lời thề để khép phong ấn';
  hero(5).choices[1].text = 'Bạn tìm phần còn lại của giao ước trong bản chép cũ và dùng nó để khép cửa điện. Người ở vùng biên được trở về khi đã có lối an toàn.';
  hero(5).moment = 'Khép câu chuyện Huyết Ước ở vùng biên';
  harlot.choices[0].label = 'Yêu cầu đối chiếu chứng cứ tại sảnh chính';
  harlot.choices[0].check.stat = 'INT';
  harlot.choices[0].success.text = 'Người giữ cửa mở sảnh. Bạn đề nghị họ ghi lời chứng và cất bản sao trước khi người trong nhà kịp dọn giấy tờ.';
  harlot.choices[0].fail.text = 'Người giữ cửa khép sảnh. Bạn phải tìm người chép hồ sơ khác và trả tiền xin tiếp cận sổ.';

  const dawn = index => get('human_party_party_a_' + index);
  dawn(6).text = 'Kael đặt huy hiệu Dawn Torch lên bàn. Một vài chiếc ghế đã trống qua nhiều chuyến đi. Anh hỏi bạn muốn dẫn nhóm tiếp theo hay treo huy hiệu ở nơi mọi người còn có thể tìm thấy.';
  dawn(6).contextText = [
    {require:{notBandMember:'Kael'},text:'Huy hiệu Dawn Torch còn nằm cạnh bản đồ cũ. Những người còn đi cùng chờ bạn quyết định có mở thêm một chuyến hay để lại bản đồ cho quán trọ.'},
    {require:{bandMember:'Grom',any:[{bandMember:'Lyra'}]},text:'Lyra đem lại bản đồ đầu tiên của đội. Grom lau chiếc ghế cũ cạnh cửa. Trước những người vẫn ở đây, Kael đặt huy hiệu Dawn Torch lên bàn để bạn quyết định.'},
    {require:{notBandMember:'Grom',any:[{notBandMember:'Lyra'}]},text:'Hai chiếc ghế do người cũ để lại vẫn trống. Kael đặt huy hiệu Dawn Torch cạnh bản đồ, hỏi bạn muốn dẫn người mới đi tiếp hay để bản đồ lại cho quán trọ.'},
    {require:{notBandMember:'Grom'},text:'Kael đặt huy hiệu Dawn Torch cạnh chiếc ghế của người không còn đi cùng đội. Một người vẫn ở lại cuộn bản đồ, chờ bạn quyết định.'},
    {require:{notBandMember:'Lyra'},text:'Kael tìm thấy nét mực của người đã rời đội trên bản đồ. Anh đặt huy hiệu Dawn Torch cạnh đó và hỏi bạn sẽ dùng nó ở chuyến nào, hay giữ nó tại quán.'},
  ];
  dawn(6).choices[1].label = 'Để lại huy hiệu và kết thúc hành trình của đội';
  dawn(6).choices[1].text = 'Bạn treo huy hiệu cạnh bản đồ cũ. Những người còn ở đây ghi lại chuyến đi họ nhớ nhất rồi chia tay.';
  dawn(6).choices[0].success.text = 'Bạn nhận huy hiệu. Những người còn đi cùng mở bản đồ và dành một chỗ trống cho tên người mới.';
  dawn(6).choices[0].fail.text = 'Bạn nhận huy hiệu và xin thời gian trước chuyến tiếp theo. Bản đồ nằm sẵn cùng những ghi chép cuối.';

  const dusk = index => get('human_party_party_f_' + index);
  const funeral = dusk(4).require;
  const beforeLastFight = dusk(3).require.anyFlags;
  funeral.any = [{anyFlags:funeral.anyFlags},
    {anyFlags:beforeLastFight,notBandMember:'Ignis'},
    {anyFlags:beforeLastFight,notBandMember:'Vera'}];
  delete funeral.anyFlags;
  dusk(4).text = 'Các thành viên còn lại của Dusk Wall đã đi tới cuối đường. Những người từng được họ che chở đem áo choàng và kiếm cũ lên vách núi. Họ muốn bạn quyết định cách tiễn biệt.';
  dusk(4).contextText = [
    {require:{bandMember:'Ignis',any:[{bandMember:'Vera'}]},text:'Ignis qua đời bên lò sưởi. Vera sống thêm một mùa, gửi hết sổ bùa hộ vệ cho người nối nghiệp. Đến đêm tuyết đầu tiên, bà trút hơi thở cuối cùng ngay cạnh chiếc ghế của ông.'},
    {require:{notBandMember:'Ignis',bandMember:'Vera'},text:'Sau khi người giữ kiếm không còn trở về, Vera mang áo choàng của ông lên vách Răng Cưa. Bà giữ nó qua mùa cuối cùng của mình rồi qua đời. Người giữ đền trao bạn chiếc áo cùng lời dặn mai táng.'},
    {require:{bandMember:'Ignis',notBandMember:'Vera'},text:'Ignis đem sổ bùa của người không còn đi cùng Dusk Wall đặt cạnh lò. Khi ông qua đời, ông đã để lại trang đầu còn trắng để ai tới tiễn có chỗ ghi tên.'},
  ];
  dusk(4).choices[0].success.text = 'Những người Dusk Wall từng bảo vệ đến đọc lời tiễn. Người giữ đền ghi tên những người đã khuất, cùng chỗ trống cho lời chứng đến muộn.';
  dusk(4).choices[0].fail.text = 'Các quý tộc cãi nhau về quyền đọc điếu văn. Bạn giữ riêng một bản tên người đã khuất để gửi lại cho những người không thể đến.';
  dusk(4).choices[1].text = 'Bạn lập chỗ tưởng niệm trên vách Răng Cưa. Người đã được mai táng từ trước được ghi tên bên cạnh những di vật gửi lại hôm nay.';
  dusk(4).recall = dusk(4).recall.map(recall => ({...recall,text:recall.text.replace('Hai nấm mồ cô độc','Nơi tưởng niệm')}));

  const duskLegacy = dusk(5);
  delete duskLegacy.require.band;
  delete duskLegacy.arc;
  duskLegacy.lifeChapter = true;
  duskLegacy.after = {id:dusk(4).id,years:1};
  duskLegacy.text = 'Những người từng theo Dusk Wall đưa bản đề nghị lập nhóm bảo hộ mới. Bạn có thể nhận trách nhiệm, hoặc để lời thề cũ lại nơi tưởng niệm.';
  duskLegacy.choices[1].label = 'Khép lời thề và trở về cuộc sống riêng';

  const mentor = get('swd_c1_noble_blood');
  mentor.text = 'Trong đêm hội, Cassian nhìn thấy chiếc kẹp tóc bạn mang theo. Hắn từng thấy kiểu gia huy ấy trong sổ hộ tịch nhà Aubray. Hắn đề nghị nhờ viên thư lại đối chiếu bản sao, với điều kiện tên mình được giữ kín.';
  mentor.choices[0].label = 'Nhờ Cassian chuyển lời cho viên thư lại';
  mentor.choices[0].text = 'Cassian mang về ngày hẹn và thông tin về người giữ sổ. Bạn đồng ý giữ kín vai trò của hắn.';
  mentor.choices[0].moment = 'Nhờ Cassian tìm người giữ sổ Aubray';
  mentor.choices[1].label = 'Đòi tự xem bản sao thay vì nhờ hắn chuyển lời';
  mentor.choices[1].success.text = 'Cassian trả phí sao lục qua viên thư lại. Bạn đọc được bản ghi mà không phải giao chiếc kẹp tóc.';
  mentor.choices[1].fail.text = 'Cuộc cãi vã khiến viên thư lại thu lại bản sao. Cassian từ chối đứng ra bảo lãnh cho lần xem sổ tiếp theo.';

  for (const [sceneId, name, invitation, parting] of [
    ['a_m2','Lyra','Lyra tách một tờ khỏi cuốn sách phép. Cô vẽ căn nhà mình mong có sau những chuyến đi rồi đẩy tờ giấy sang cho bạn vẽ tiếp.','Lyra vẽ thêm bàn cho khách và hẹn bạn tới uống trà.'],
    ['b_m3','Elara','Khi phòng bệnh đã vắng, Elara giữ bạn lại bên ô cửa. Cô muốn biết hai người có thể hẹn nhau cả vào những ngày chẳng ai cần chữa trị.','Hai người hẹn một bữa tối cùng những người trực phòng bệnh.'],
    ['c_m3','Nia','Nia đợi đến khi em gái đã về nhà mới tìm bạn. Cô mời bạn về ra mắt gia đình, lần này với tư cách người cô muốn chung sống.','Nia vẫn để phần bạn một chiếc bánh trong những bữa cơm nhà.'],
    ['d_m3','Kira','Kira gỡ tấm rèm vẫn che mắt mình, ngồi cạnh bạn đón bình minh. Cô hỏi liệu hai người có thể cùng thức dậy như thế vào những năm sau.','Kira tựa vai bạn đến lúc trời sáng rồi trở về lều của mình.'],
    ['e_4','Celine','Celine cho bạn đọc trang nhật ký cô viết sau khi lời nguyền tan. Cuối trang là lời mời về chung nhà ở Tháp Ngà, ký tên cô.','Celine khép nhật ký rồi mời bạn ký tên vào trang dành cho bè bạn.'],
  ]) {
    const scene = get('human_party_party_' + sceneId);
    const success = scene.choices[0].success;
    const saved = success.effects.flags[0];
    add({id:scene.id+'_promise',lifeChapter:true,after:{id:scene.id,years:1},
      stages:['adult','middle','elder'],require:{flags:[saved],spouse:false,band:scene.require.band,bandMember:name,gender:'male'},
      text:invitation,choices:[
        {label:'Chung một mái nhà với '+name,text:name+' nắm tay bạn. Hai người hẹn ngày dọn về ở cùng nhau.',effects:{marryMember:name,joy:8},moment:'Chọn chung sống với '+name},
        {label:'Giữ tình bạn với '+name,text:parting,effects:{memberBond:{[name]:8}},moment:'Giữ tình bạn với '+name},
      ]});
  }

  const civilianJobs = data.jobs.filter(job => !job.combat && job.races?.includes('human')).map(job => job.id);
  const noncombat = (id, label, text, nextFlag, effects) => {
    const event = get(id);
    event.jobChoices ??= [];
    const civilFlag = id + '_civil_action';
    const next = get(id.replace(/_([0-9]+)$/, (_, n) => '_' + (Number(n) + 1)));
    function allowCivil(requirement) {
      if (requirement.anyFlags?.includes(nextFlag)) requirement.anyFlags.push(civilFlag);
      for (const alternative of requirement.any || []) allowCivil(alternative);
    }
    allowCivil(next.require);
    event.jobChoices.unshift({...flag(label,text,civilFlag,effects),moment:label,legacyFlag:nextFlag,require:{job:civilianJobs}});
    event.recall ??= [];
    event.recall.push({flags:[civilFlag],text});
    if (id === 'human_arc_farmer_3' || id === 'human_arc_priest_sin_4') {
      const witness = id === 'human_arc_farmer_3'
        ? 'Người từng đứng tên kiến nghị đưa bạn tờ biên nhận đầu tiên, vẫn còn ba dấu tay của ba làng.'
        : 'Người giữ án mở gói lời khai bạn đã chuyển khỏi phòng xưng tội. Dấu niêm của Lucius còn nguyên trước mặt giáo dân.';
      next.contextText = [{require:{flags:[civilFlag]},text:witness+' '+next.text},...(next.contextText || [])];
    }
  };
  for (const values of [
    ['human_arc_mercenary_3','Đối chiếu bản giao kèo với hồ sơ đi săn','Bạn đưa người giữ sổ chứng từ có hai chữ ký. Morovan bị triệu đến trả lời trước viên quan giữ rừng.','merc_3_infiltrated',{INT:2}],
    ['human_arc_mercenary_4','Giao giấy tờ cho người xét xử','Bạn đưa bản sao cho từng nhân chứng. Morovan phải trả lại quỹ lương của Sói Bạc trong lúc chờ xét xử.','merc_4_rich_coward',{fame:8}],
    ['human_arc_refugee_4','Gọi người ngoài chặn việc đưa dân vào tế đàn','Bạn đánh dấu lối ra và đưa danh sách cho người coi bến. Đoàn người chờ sẵn ở bến để đưa dân tị nạn đi.','refugee_4_savior',{fame:8}],
    ['human_arc_farmer_3','Gom biên nhận và đưa làng đi làm chứng','Bạn giữ được biên nhận của ba làng. Khi vụ việc bị đưa ra công khai, người thu thuế phải chấp nhận nghe kiến nghị.','farm_3_rebel_leader',{fame:8}],
    ['human_arc_knight_orphan_4','Đưa những người từng làm chứng ra khỏi điện','Bạn dẫn người qua cửa dành cho người chép sổ. Bằng chứng về tế đàn được đưa ra trước giáo dân.','ko_4_walked_away',{INT:2}],
    ['human_arc_priest_sin_4','Mang lời khai đã niêm ra khỏi phòng xưng tội','Bạn giữ được chứng từ có dấu của Lucius và trao cho người chủ trì buổi xét xử.','psin_4_failed_assassination',{fame:8}],
    ['human_arc_half_elf_4','Tổ chức đưa người và hạt giống ra khỏi đám cháy','Bạn giao người giữ vườn danh sách những bầu cây phải mang đi trước. Họ giữ được giống và ghi lại sự giúp đỡ.','helf_4_savior',{fame:8}],
    ['human_arc_hero_descendant_4','Giải nghĩa giao ước cùng người giữ điện','Bạn tìm được một bản sao còn nguyên. Người giữ điện đánh dấu đoạn nói cách đóng phong ấn từ bên trong.','hero_4_truth_breaker',{INT:2}],
    ['human_arc_hunter_3','Ghi lối đi và giao bản đồ cho Rangers','Rangers chỉ đường tránh cho các bếp ở chân núi. Họ nhờ bạn giữ bản gốc để lần sau đối chiếu dấu mới.','hunter_3_guide',{fame:5}],
    ['human_arc_soldier_3','Giữ sổ quân nhu và mở đường lui cho người bị kẹt','Bạn dùng danh sách khẩu phần để kiểm số người đã ra trước khi xe quay lại tìm người còn thiếu.','sold_3_hero',{fame:5}],
    ['human_party_party_a_1','Đánh dấu lối ra và gọi từng người lùi về đó','Bạn giữ đầu dây ở cửa. Từng người lần theo chỗ đánh dấu ra khỏi hang.','pa_1_teamwork',{joy:4}],
    ['human_party_party_b_4','Tìm đường để đồng đội rút khỏi kết giới','Bạn đọc dấu đường trên đá. Người đứng sau lần theo lối hẹp và dìu người giữ kết giới ra khi người ấy kiệt sức.','pb_4_saved_elara',{joy:4}],
    ['human_party_party_c_4','Yêu cầu chủ nợ đưa bản khế và gọi người làm chứng','Chủ nợ không đọc được tên trên bản khế trước người làm chứng. Garrick giữ tờ bản sao để tự ra trả lời ngày sau.','pc_4_brothers_in_arms',{joy:4}],
    ['human_party_party_e_3','Mở đường rút khỏi vùng lửa','Bạn giữ danh sách những người còn bên trong. Nhóm người mang nước lùi từng chuyến cho tới khi mọi người qua khỏi chân núi.','pe_3_cowardly_retreat',{joy:4}],
    ['human_party_party_f_1','Chọn đường đưa dân qua đèo trước cuộc đối đầu','Bạn đối chiếu bản đồ, chuyển mọi người qua đường tránh và báo tín hiệu khi lối đã trống.','pf_1_observer',{joy:4}],
    ['human_party_party_f_3','Mở lối rút lui và giữ đường tiếp viện','Bạn mở sẵn cửa phía sườn núi. Những người đánh chặn cầm chân Ma Tướng cho đến khi mọi người rời được vùng nguy hiểm.','pf_3_successor',{joy:4}],
  ]) noncombat(...values);
  for (const letter of ['b','c','d','e']) {
    const scene = get(`human_party_party_${letter}_1`);
    const fallback = scene.choices.find(c => c.effects?.flags?.length || c.fail?.effects?.flags?.length);
    if (!fallback) throw new Error('Thiếu đường nối cho ' + scene.id);
    noncombat(scene.id, 'Ở tuyến sau, lo đường lui và bàn giao người cần giúp',
      'Bạn giữ lối xuống trạm, đếm đủ người rút lui rồi báo lại cho nhóm. Những người đi đầu tiếp tục khi đã có đường thoát.',
      (fallback.effects || fallback.fail.effects).flags[0], {joy:2});
  }
}

module.exports = {install};
