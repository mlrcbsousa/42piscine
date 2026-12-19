#include "../driver.h"

void	ft_putnbr_base(int nbr, char *base);

/* pairs: number base */
int	main(int argc, char **argv)
{
	INPUTS("42", "0123456789", "255", "0123456789ABCDEF", "-42", "01", "8", "poneyvif", "0", "01", "-2147483648", "0123456789", "2147483647", "0123456789abcdef", "5", "0", "5", "0120", "5", "01+", "5", "01-", "5", "");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		printf("%s in ", in[i]);
		show(in[i + 1]);
		printf(" -> ");
		ft_putnbr_base(atoi(in[i]), in[i + 1]);
		printf("|\n");
	}
	return (0);
}
