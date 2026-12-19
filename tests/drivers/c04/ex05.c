#include "../driver.h"

int	ft_atoi_base(char *str, char *base);

/* pairs: string base */
int	main(int argc, char **argv)
{
	INPUTS("2a", "0123456789abcdef", "  -ff", "0123456789abcdef", "101010", "01", "--+42", "0123456789", "vif", "poneyvif", "12", "0", "12", "011", "12", "01+2", "12 3", "0123456789", "-80000000", "0123456789abcdef");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		show(in[i]);
		printf(" in ");
		show(in[i + 1]);
		printf(" -> %d\n", ft_atoi_base(in[i], in[i + 1]));
	}
	return (0);
}
