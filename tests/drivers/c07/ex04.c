#include "../driver.h"

char	*ft_convert_base(char *nbr, char *base_from, char *base_to);

/* triples: number base_from base_to */
int	main(int argc, char **argv)
{
	INPUTS("42", "0123456789", "01", "  -ff", "0123456789abcdef", "0123456789", "101010", "01", "poneyvif", "0", "01", "0123456789", "-2147483648", "0123456789", "0123456789abcdef", "12", "0", "01", "12", "01", "0+1");
	for (int i = 0; i + 2 < n_in; i += 3)
	{
		char	*r = ft_convert_base(in[i], in[i + 1], in[i + 2]);

		show(in[i]);
		printf(" from ");
		show(in[i + 1]);
		printf(" to ");
		show(in[i + 2]);
		printf(" -> ");
		show(r);
		printf("\n");
		free(r);
	}
	return (0);
}
