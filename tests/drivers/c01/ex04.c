#include "../driver.h"

void	ft_ultimate_div_mod(int *a, int *b);

int	main(int argc, char **argv)
{
	INPUTS("42", "5", "-7", "2", "10", "10");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	a = atoi(in[i]), b = atoi(in[i + 1]);

		if (!b)
		{
			printf("%d / 0 skipped\n", a);
			continue ;
		}
		ft_ultimate_div_mod(&a, &b);
		printf("%s, %s -> a %d, b %d\n", in[i], in[i + 1], a, b);
	}
	return (0);
}
